require 'cgi'
require 'uri'

# Open Graph and Twitter card tags for the <head> of every page (links shared in social media,
# chat and mail then show a title, a short text and a picture).
module OpenGraphHelper
  SITE_URL = 'https://jamoma.org'.freeze
  DEFAULT_IMAGE = '/images/og-image.png'.freeze
  DEFAULT_IMAGE_ALT = 'Windows of Jamoma modules for Max: parameter controls, speaker weights, an equalizer and a mapper.'.freeze
  DEFAULT_DESCRIPTION = 'Jamoma: modular patching and programming for realtime media.'.freeze

  # Plain text of a bit of HTML: scripts and styles dropped, tags dropped, entities decoded, white space collapsed.
  def open_graph_text(html)
    plain = html.to_s.gsub(%r{<(script|style)\b.*?</\1>}im, ' ').gsub(/<[^>]*>/, ' ')
    CGI.unescapeHTML(plain.gsub(/&(nbsp|#160|#xa0);/i, ' ')).gsub(/\s+/, ' ').strip
  end

  # The HTML inside the first paragraph that has any text, or nil.
  def open_graph_first_paragraph(html)
    html.to_s.scan(%r{<p\b[^>]*>(.*?)</p>}im).flatten.find { |p| !open_graph_text(p).empty? }
  end

  # The text cut at a word so that it fits in 200 characters, with an ellipsis if cut.
  def open_graph_excerpt(text, limit = 200)
    text = text[0, limit - 1].sub(/\s+\S*\z/, '').sub(/[\s,;:.-]+\z/, '') + '…' if text.length > limit
    text.sub(/:\z/, '.')
  end

  IMAGE_EXTENSIONS = /\.(png|jpe?g|gif|webp)(\?.*)?\z/i

  # The pictures of a bit of HTML that a link preview can show, as {url:, alt:} (alt is the raw attribute or nil), in page order.
  # A picture inside a link to an image (the thumbnails of fancyImage) gives the linked full-size picture. Relative
  # addresses are resolved against page_url, the full address of the page. Pictures from other sites (badges, widgets) are skipped.
  def open_graph_pictures(html, page_url)
    html.to_s.scan(/(<a\s[^>]*href\s*=\s*["']([^"']+)["'][^>]*>\s*)?(<img\s[^>]*>)/im).filter_map do |_, link, tag|
      src = tag[/\ssrc\s*=\s*["']([^"']+)["']/i, 1]
      candidate = CGI.unescapeHTML(link.to_s =~ IMAGE_EXTENSIONS ? link : src.to_s)
      next unless candidate =~ IMAGE_EXTENSIONS
      url = URI.join(page_url, candidate)
      alt = tag.match(/\salt\s*=\s*(?:"([^"]*)"|'([^']*)')/i)&.captures&.compact&.first
      { url: url.to_s, alt: alt } if %w[jamoma.org www.jamoma.org].include?(url.host)
    rescue URI::Error
      nil
    end
  end

  # Address of the first picture in a bit of HTML that a link preview can show, or nil (see open_graph_pictures).
  def open_graph_image(html, page_url)
    open_graph_pictures(html, page_url).first&.fetch(:url)
  end

  # The alt text of that first picture if it says something (not empty, not just a file name), else nil.
  def open_graph_image_alt(html, page_url)
    alt = open_graph_text(open_graph_pictures(html, page_url).first&.fetch(:alt))
    alt.empty? || alt =~ %r{/|\.(png|jpe?g|gif|webp)\b}i ? nil : alt
  end

  CONTENT_DIR = File.expand_path('../content', __dir__)
  # Pictures at least this much wider than tall fit the large card (it shows 1.91:1) without losing much.
  WIDE_RATIO = 1.5
  # Narrower pictures would be blown up by the large card (Twitter recommends at least 600 pixels).
  MIN_LARGE_WIDTH = 600

  # [width, height] of a PNG, JPEG or GIF from its bytes, or nil.
  def open_graph_image_size(bytes)
    bytes = bytes.b
    if bytes.start_with?("\x89PNG\r\n\x1a\n".b) && bytes.bytesize >= 24
      bytes[16, 8].unpack('NN')
    elsif bytes.start_with?('GIF8'.b) && bytes.bytesize >= 10
      bytes[6, 4].unpack('vv')
    elsif bytes.start_with?("\xFF\xD8".b)
      pos = 2
      while pos + 9 < bytes.bytesize
        break unless bytes.getbyte(pos) == 0xFF
        marker = bytes.getbyte(pos + 1)
        if (0xC0..0xCF).cover?(marker) && ![0xC4, 0xC8, 0xCC].include?(marker)
          height, width = bytes[pos + 5, 4].unpack('nn')
          return [width, height]
        end
        pos += 2 + bytes[pos + 2, 2].unpack1('n')
      end
      nil
    end
  end

  # 'summary_large_image' for a wide and large enough picture, else 'summary' (the small thumbnail, shown whole).
  def open_graph_card(size)
    size && size[1].positive? && size[0] >= MIN_LARGE_WIDTH && size[0].to_f / size[1] >= WIDE_RATIO ? 'summary_large_image' : 'summary'
  end

  # [width, height] of a picture at a full address, read from its file in content/ if it is on this site, else nil.
  def open_graph_local_size(url)
    uri = URI.parse(url)
    return nil unless %w[jamoma.org www.jamoma.org].include?(uri.host)
    file = File.join(CONTENT_DIR, URI::DEFAULT_PARSER.unescape(uri.path))
    File.file?(file) ? open_graph_image_size(File.binread(file, 262_144)) : nil
  rescue URI::Error
    nil
  end

  # The card for a picture at a full address: by its shape (see open_graph_card), 'summary' if the size is unknown.
  def open_graph_card_for(url)
    open_graph_card(open_graph_local_size(url))
  end

  # The meta tags. url is the full address of the page; image is a path or address (default: the site's picture);
  # image_alt describes the picture (default: the page title, or a description of the default picture);
  # card is the Twitter card (default: by the shape of the picture, see open_graph_card).
  def open_graph_tags(title:, url:, description: nil, type: 'website', image: nil, image_alt: nil, card: nil)
    desc = open_graph_excerpt(open_graph_text(description))
    desc = DEFAULT_DESCRIPTION if desc.empty?
    default_image = image.nil?
    image = SITE_URL + (image || DEFAULT_IMAGE) unless image.to_s.start_with?('http')
    image_alt = open_graph_text(image_alt)
    image_alt = (default_image ? DEFAULT_IMAGE_ALT : open_graph_text(title)) if image_alt.empty?
    size = open_graph_local_size(image)
    card ||= open_graph_card(size)
    tag = ->(attr, name, value) { %(<meta #{attr}="#{name}" content="#{CGI.escapeHTML(value.to_s)}">) }
    [
      tag.('property', 'og:site_name', 'Jamoma'),
      tag.('property', 'og:type', type),
      tag.('property', 'og:title', open_graph_text(title)),
      tag.('property', 'og:url', url),
      tag.('property', 'og:description', desc),
      tag.('property', 'og:image', image),
      tag.('property', 'og:image:alt', image_alt),
      *(size ? [tag.('property', 'og:image:width', size[0]), tag.('property', 'og:image:height', size[1])] : []),
      tag.('name', 'twitter:card', card),
      tag.('name', 'twitter:image:alt', image_alt)
    ].join("\n  ")
  end
end

include OpenGraphHelper
