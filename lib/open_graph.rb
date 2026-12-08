require 'cgi'
require 'uri'

# Open Graph and Twitter card tags for the <head> of every page (links shared in social media,
# chat and mail then show a title, a short text and a picture).
module OpenGraphHelper
  SITE_URL = 'https://jamoma.org'.freeze
  DEFAULT_IMAGE = '/images/og-image.png'.freeze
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

  # Address of the first picture in a bit of HTML that a link preview can show, or nil. A picture inside a
  # link to an image (the thumbnails of fancyImage) gives the linked full-size picture. Relative addresses
  # are resolved against page_url, the full address of the page. Pictures from other sites (badges, widgets) are skipped.
  def open_graph_image(html, page_url)
    html.to_s.scan(/(<a\s[^>]*href\s*=\s*["']([^"']+)["'][^>]*>\s*)?<img\s[^>]*src\s*=\s*["']([^"']+)["']/im).each do |_, link, src|
      candidate = CGI.unescapeHTML(link.to_s =~ IMAGE_EXTENSIONS ? link : src)
      next unless candidate =~ IMAGE_EXTENSIONS
      url = URI.join(page_url, candidate)
      return url.to_s if %w[jamoma.org www.jamoma.org].include?(url.host)
    rescue URI::Error
      next
    end
    nil
  end

  CONTENT_DIR = File.expand_path('../content', __dir__)
  # Pictures at least this much wider than tall fit the large card (it shows 1.91:1) without losing much.
  WIDE_RATIO = 1.5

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

  # 'summary_large_image' for a wide picture, else 'summary' (the small thumbnail, shown whole).
  def open_graph_card(size)
    size && size[1].positive? && size[0].to_f / size[1] >= WIDE_RATIO ? 'summary_large_image' : 'summary'
  end

  # The card for a picture at a full address: read from its file in content/ if it is on this site.
  def open_graph_card_for(url)
    uri = URI.parse(url)
    return 'summary' unless %w[jamoma.org www.jamoma.org].include?(uri.host)
    file = File.join(CONTENT_DIR, URI::DEFAULT_PARSER.unescape(uri.path))
    open_graph_card(File.file?(file) ? open_graph_image_size(File.binread(file, 262_144)) : nil)
  rescue URI::Error
    'summary'
  end

  # The meta tags. url is the full address of the page; image is a path or address (default: the site's picture);
  # card is the Twitter card (default: by the shape of the picture, see open_graph_card_for).
  def open_graph_tags(title:, url:, description: nil, type: 'website', image: nil, card: nil)
    desc = open_graph_excerpt(open_graph_text(description))
    desc = DEFAULT_DESCRIPTION if desc.empty?
    image = SITE_URL + (image || DEFAULT_IMAGE) unless image.to_s.start_with?('http')
    card ||= open_graph_card_for(image)
    tag = ->(attr, name, value) { %(<meta #{attr}="#{name}" content="#{CGI.escapeHTML(value.to_s)}">) }
    [
      tag.('property', 'og:site_name', 'Jamoma'),
      tag.('property', 'og:type', type),
      tag.('property', 'og:title', open_graph_text(title)),
      tag.('property', 'og:url', url),
      tag.('property', 'og:description', desc),
      tag.('property', 'og:image', image),
      tag.('name', 'twitter:card', card)
    ].join("\n  ")
  end
end

include OpenGraphHelper
