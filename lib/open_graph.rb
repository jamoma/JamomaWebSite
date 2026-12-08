require 'cgi'
require 'uri'

# Open Graph and Twitter card tags for the <head> of every page (links shared in social media,
# chat and mail then show a title, a short text and a picture).
module OpenGraphHelper
  SITE_URL = 'https://jamoma.org'.freeze
  DEFAULT_IMAGE = '/images/og-image.png'.freeze
  DEFAULT_DESCRIPTION = 'Jamoma: modular patching and programming for realtime media.'.freeze

  # Plain text of a bit of HTML: tags dropped, entities decoded, white space collapsed.
  def open_graph_text(html)
    CGI.unescapeHTML(html.to_s.gsub(/<[^>]*>/, ' ')).gsub(/\s+/, ' ').strip
  end

  # The text cut at a word so that it fits in 200 characters, with an ellipsis if cut.
  def open_graph_excerpt(text, limit = 200)
    return text if text.length <= limit
    text[0, limit - 1].sub(/\s+\S*\z/, '').sub(/[\s,;:.-]+\z/, '') + '…'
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

  # The meta tags. url is the full address of the page; image is a path or address (default: the site's picture).
  def open_graph_tags(title:, url:, description: nil, type: 'website', image: nil)
    desc = open_graph_excerpt(open_graph_text(description))
    desc = DEFAULT_DESCRIPTION if desc.empty?
    image = SITE_URL + (image || DEFAULT_IMAGE) unless image.to_s.start_with?('http')
    tag = ->(attr, name, value) { %(<meta #{attr}="#{name}" content="#{CGI.escapeHTML(value.to_s)}">) }
    [
      tag.('property', 'og:site_name', 'Jamoma'),
      tag.('property', 'og:type', type),
      tag.('property', 'og:title', open_graph_text(title)),
      tag.('property', 'og:url', url),
      tag.('property', 'og:description', desc),
      tag.('property', 'og:image', image),
      tag.('name', 'twitter:card', 'summary_large_image')
    ].join("\n  ")
  end
end

include OpenGraphHelper
