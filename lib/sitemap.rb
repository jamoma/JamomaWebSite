# frozen_string_literal: true

# The pages listed in /sitemap.xml: every published HTML page, without the 404 page and without the paths that
# content/.htaccess takes offline (404) or redirects (301), since search engines should not be sent there.
module SitemapHelper
  HTACCESS = File.join(__dir__, '..', 'content', '.htaccess')

  # Regexps for the paths .htaccess answers with 404 or a redirect.
  def sitemap_excluded_patterns
    rules = File.read(HTACCESS)
    matches = rules.scan(/^RedirectMatch \d+ (\S+)/).flatten.map { |re| Regexp.new(re) }
    prefixes = rules.scan(/^Redirect \d+ (\S+)/).flatten.map { |prefix| /\A#{Regexp.escape(prefix)}/ }
    matches + prefixes
  end

  # The https address of a page, with spaces and non-ASCII characters percent-encoded (UTF-8), as the sitemap format asks.
  def sitemap_url(item)
    @config[:base_url] + item.path.b.gsub(/[^\x21-\x7E]/n) { |c| format('%%%02X', c.ord) }.force_encoding('UTF-8')
  end

  # Without <lastmod>: the build only knows file times, which are the checkout time on GitHub, and a wrong date is worse
  # than none.
  def sitemap_items
    excluded = sitemap_excluded_patterns
    @items.select do |item|
      path = item.path
      path && path.end_with?('/') && excluded.none? { |re| re.match?(path) }
    end.sort_by(&:path)
  end
end

include SitemapHelper
