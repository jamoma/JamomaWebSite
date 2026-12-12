# frozen_string_literal: true

# The old pages (content/deprecated_pages/ and preParsedContent/modules) are only built on request:
# a plain compile must not write them into output/ (what is not built is not uploaded), and
# SITE_DEPRECATED=1 brings them back for previewing and editing.
# Run: bundle exec ruby test/build_test.rb  (compiles the site twice, about 5 seconds)
Encoding.default_external = Encoding::UTF_8
require 'minitest/autorun'
require 'fileutils'
require 'open3'
require 'cgi'

ROOT = File.expand_path('..', __dir__)

class BuildTest < Minitest::Test
  OLD = %w[deprecated_pages tutorials].freeze

  def compile(env = {})
    out, st = Open3.capture2e(env, 'bundle', 'exec', 'nanoc', 'compile', chdir: ROOT)
    assert st.success?, out
  end

  def clear_old_output
    OLD.each { |d| FileUtils.rm_rf(File.join(ROOT, 'output', d)) }
  end

  def test_old_pages_are_not_built_by_default
    clear_old_output
    compile('SITE_DEPRECATED' => nil)
    OLD.each { |d| refute Dir.exist?(File.join(ROOT, 'output', d)), "output/#{d} must not be built by default" }
    assert File.exist?(File.join(ROOT, 'output', 'index.html'))
    assert File.exist?(File.join(ROOT, 'output', 'max', 'tutorials', 'index.html'))  # the current tutorials are not "old"
  end

  def test_old_pages_are_built_when_asked
    clear_old_output
    compile('SITE_DEPRECATED' => '1')
    assert File.exist?(File.join(ROOT, 'output', 'deprecated_pages', 'tutorials', 'anatomy-of-a-preset', 'index.html'))
    assert File.exist?(File.join(ROOT, 'output', 'tutorials', 'modules', 'jmod.cueManager.html'))
  ensure
    clear_old_output
    compile('SITE_DEPRECATED' => nil)
  end

  def test_pages_have_open_graph_tags
    compile('SITE_DEPRECATED' => nil)
    { 'index.html' => 'website', 'blog/2013-01-06-happy-new-web-site/index.html' => 'article', 'about/team/index.html' => 'website' }.each do |page, type|
      html = File.read(File.join(ROOT, 'output', page), encoding: 'UTF-8')
      assert_includes html, %(<meta property="og:type" content="#{type}">), page
      %w[og:title og:url og:description og:image twitter:card].each { |p| assert_match(/(property|name)="#{p}" content="[^"]+"/, html, "#{page}: #{p}") }
    end
    assert File.exist?(File.join(ROOT, 'output', 'images', 'og-image.png'))
    post = File.read(File.join(ROOT, 'output', 'blog', '2013-01-06-happy-new-web-site', 'index.html'), encoding: 'UTF-8')
    assert_includes post, 'og:image" content="https://jamoma.org/blog/2013-01-06-happy-new-web-site/images/cal.png"'
    team = File.read(File.join(ROOT, 'output', 'about', 'team', 'index.html'), encoding: 'UTF-8')
    assert_includes team, 'og:image" content="https://jamoma.org/images/og-image.png"' # no picture of its own: the default
    assert_includes team, 'og:description" content="The people behind Jamoma: its core developers, the others who have contributed since 2005, and how to join in."'
    assert_includes team, 'og:image:alt" content="Windows of Jamoma modules for Max'
    assert_includes post, 'og:image:alt" content="2013 page"' # the caption of the picture in the post
    assert_includes post, 'og:image:width" content="900"'
    assert_includes team, 'twitter:card" content="summary_large_image"'                 # 1200x630: wide
    assert_includes post, 'twitter:card" content="summary"'                              # cal.png is square: the small card
  end

  # Pages whose first paragraph would make a poor preview have a description of their own (in the page header).
  def test_main_pages_have_their_own_descriptions
    compile('SITE_DEPRECATED' => nil)
    {
      "blog/index.html" => "Recent news from the Jamoma project: new releases, workshops, publications and development updates.",
      "blog/archive/index.html" => "All news posts from the Jamoma project since 2005: releases, workshops, publications and development updates.",
      "download/index.html" => "Download Jamoma 3.0.0-alpha.1 for Max 9 (macOS and Windows), or Jamoma 1 for earlier versions of Max.",
      "publications/index.html" => "Papers and articles about the development and use of Jamoma.",
      "community/index.html" => "Ask questions about Jamoma and discuss its use and development in the Jamoma user and developer groups on Google Groups.",
      "max/tutorials/index.html" => "Tutorials for Jamoma for Max are forthcoming.",
      "pd/tutorials/index.html" => "Tutorials for Jamoma for PureData (Pd) are forthcoming.",
      "privacy/index.html" => "Terms and privacy: the Jamoma mailing lists run on Google Groups, and subscriber lists are never passed on to third parties."
    }.each do |page, text|
      html = File.read(File.join(ROOT, 'output', page), encoding: 'UTF-8')
      assert_includes html, %(og:description" content="#{text}">), page
    end
  end

  # Every post has a usable description: not a date stamp, a bare address or a stray textile marker.
  # One community page links to the two Google Groups (Google no longer allows them to be embedded).
  def test_community_page_links_to_both_google_groups
    FileUtils.rm_rf(File.join(ROOT, 'output', 'forums'))   # Nanoc does not remove stale output
    compile('SITE_DEPRECATED' => nil)
    html = File.read(File.join(ROOT, 'output', 'community', 'index.html'), encoding: 'UTF-8')
    assert_includes html, 'href="https://groups.google.com/g/jamoma-users"'
    assert_includes html, 'href="https://groups.google.com/g/jamoma-dev"'
    assert_includes html, 'href="/community/">Community</a>'          # in the menu
    refute File.exist?(File.join(ROOT, 'output', 'forums')), 'the old forum pages are no longer built'
    embeds = Dir[File.join(ROOT, 'output', '**', '*.html')].select { |f| File.read(f, encoding: 'UTF-8').include?('groups.google.com/forum/embed') }
    assert_empty embeds.map { |f| f.sub(ROOT + '/', '') }, 'Google Groups can no longer be embedded'
  end

  # The footer's copyright runs to the year of the build; the hosting credit (BEK) is gone since the move to Domeneshop.
  def test_footer_has_the_current_year_and_no_hosting_line
    compile('SITE_DEPRECATED' => nil)
    footer = File.read(File.join(ROOT, 'output', 'index.html'), encoding: 'UTF-8')[%r{<footer.*</footer>}m]
    assert_includes footer, "Copyright © 2003–#{Time.now.year} by the contributing authors."
    refute_match(/hosted|BEK/, footer)
    assert_includes footer, '<a href="/privacy/">Terms and privacy</a>'
  end

  # Pledgie (donations) closed in 2018 and the Ohloh badge script is gone: no page shows the button, the badge or the appeal.
  # (Old posts that mention the campaign as news, with an archived link, stay.)
  def test_no_page_has_the_pledgie_button_or_the_ohloh_badge
    compile('SITE_DEPRECATED' => nil)
    pages = Dir[File.join(ROOT, 'output', '**', '*.html')].select { |f| File.read(f, encoding: 'UTF-8') =~ %r{pledgie\.com/campaigns/\d+\.png|ohloh\.net|appreciated as a pledgie donation}i }
    assert_empty pages.map { |f| f.sub(ROOT + '/', '') }
  end

  # /sitemap.xml lists every published page with its https address; robots.txt points to it. Pages that are offline or
  # redirected through .htaccess, and the 404 page, are not in it.
  def test_sitemap_lists_the_published_pages
    compile('SITE_DEPRECATED' => nil)
    xml = File.read(File.join(ROOT, 'output', 'sitemap.xml'), encoding: 'UTF-8')
    locs = xml.scan(%r{<loc>([^<]+)</loc>}).flatten.map { |loc| CGI.unescapeHTML(loc) }
    refute_includes xml, '<lastmod>'                                  # file times are not real change dates
    assert_operator locs.size, :>, 200
    locs.each do |loc|
      assert loc.start_with?('https://www.jamoma.org/'), loc
      path = loc.sub('https://www.jamoma.org', '').b.gsub(/%([0-9A-F]{2})/i) { Regexp.last_match(1).hex.chr }.force_encoding('UTF-8')
      file = File.join(ROOT, 'output', path.end_with?('/') ? path + 'index.html' : path)
      assert File.exist?(file), "#{loc} is not in the build"
    end
    %w[/ /community/ /blog/ /blog/2013-06-03-swapping-jamoma-versions/ /about/team/].each do |path|
      assert_includes locs, "https://www.jamoma.org#{path}"
    end
    assert_empty locs.grep(%r{\Ahttps://www\.jamoma\.org/(404\.html|forums|tutorials|deprecated_pages|download/0\.6/)}), 'offline or redirected pages'
    assert_includes locs, 'https://www.jamoma.org/max/tutorials/'
    refute_match(/[^\x00-\x7F]/, xml, 'addresses are percent-encoded')
    assert_includes File.read(File.join(ROOT, 'output', 'robots.txt')), 'Sitemap: https://www.jamoma.org/sitemap.xml'
  end

  # The feed links use https, but the feed keeps its old id so feed readers treat it as the same feed.
  def test_feed_uses_https_and_keeps_its_id
    compile('SITE_DEPRECATED' => nil)
    feed = File.read(File.join(ROOT, 'output', 'blog', 'feed.xml'), encoding: 'UTF-8')
    assert_includes feed, '<id>http://www.jamoma.org/</id>'
    assert_includes feed, '<link rel="self" href="https://www.jamoma.org/blog/feed.xml"'
    refute_match %r{href="http://www\.jamoma\.org}, feed
  end

  # Feed readers find the feed through the link in the page head: it is the site's own, not the FeedBurner copy.
  def test_pages_advertise_the_sites_own_feed
    compile('SITE_DEPRECATED' => nil)
    %w[index.html blog/index.html download/index.html].each do |name|
      page = File.read(File.join(ROOT, 'output', name), encoding: 'UTF-8')
      links = page.scan(/<link[^>]*type="application\/atom\+xml"[^>]*>/)
      assert_equal 1, links.size, name
      assert_equal 'https://www.jamoma.org/blog/feed.xml', links.first[/href="([^"]+)"/, 1], name
    end
  end

  # True if path (from the site root) is a file of the build, with the exact case of every name (the server is case-sensitive,
  # macOS is not), or a folder with an index.html or index.php.
  def built?(path)
    parts = path.split('/').reject(&:empty?)
    dir = File.join(ROOT, 'output')
    parts.each do |name|
      return false unless File.directory?(dir) && Dir.children(dir).include?(name)
      dir = File.join(dir, name)
    end
    File.file?(dir) || %w[index.html index.php].any? { |i| File.file?(File.join(dir, i)) }
  end

  # Links to the site's own pages and files, as [page, link, path from the root], from every built HTML page matching only.
  def own_links(only)
    Dir[File.join(ROOT, 'output', '**', '*.html')].flat_map do |f|
      page = f.delete_prefix(File.join(ROOT, 'output')).sub(%r{index\.html\z}, '')
      next [] unless page =~ only
      File.read(f, encoding: 'UTF-8').scan(/(?:href|src)\s*=\s*["']([^"'#]+)/i).flatten.uniq.filter_map do |link|
        link = CGI.unescapeHTML(link)
        next if link =~ %r{\A(?:[a-z]+:|//)}i && link !~ %r{\Ahttps?://(?:www\.)?jamoma\.org(?:/|\z)}i
        path = link.sub(%r{\Ahttps?://(?:www\.)?jamoma\.org}i, '').split('?').first.to_s
        path = File.expand_path(path, page.end_with?('/') ? page : File.dirname(page)) unless path.start_with?('/')
        [page, link, path.gsub(/%([0-9A-F]{2})/i) { Regexp.last_match(1).hex.chr }.force_encoding('UTF-8')]
      end
    end
  end

  # Pages other than blog posts and the lists of posts (blog index, archive, categories): every link to the site itself works.
  def test_own_links_work_outside_the_blog
    compile('SITE_DEPRECATED' => nil)
    redirects = File.read(File.join(ROOT, 'output', '.htaccess')).scan(/^RedirectMatch 301 (\S+)|^Redirect 301 (\S+)/)
                    .map { |re, prefix| re ? Regexp.new(re) : /\A#{Regexp.escape(prefix)}/ }
    broken = own_links(%r{\A/(?!blog/|categories/)}).reject { |_, _, path| built?(path) || redirects.any? { |re| re.match?(path) } }
    assert_empty broken.map { |page, link, _| "#{page}: #{link}" }
  end

  # A link in a post that works on the post must also work where the post is shown in a list (blog index, archive,
  # categories): no relative links, and no addresses without https://.
  def test_post_links_do_not_depend_on_the_page_they_are_shown_on
    files = Dir[File.join(ROOT, 'content', 'blog', '20*', '*.{textile,html}')]
    bad = files.flat_map do |f|
      text = File.read(f, encoding: 'UTF-8')
      links = text.scan(/":([^\s"<>]+)/).flatten + text.scan(/(?:href|src)\s*=\s*["']([^"']+)/i).flatten
      links.map { |l| l.sub(/[.,;:!?)]+\z/, '') }.reject { |l| l =~ %r{\A(?:[a-z]+:|/|#)}i || l.empty? }
           .map { |l| "#{f.sub(ROOT + '/', '')}: #{l}" }
    end
    assert_empty bad
  end

  ALPHA_ZIP = 'https://github.com/jamoma/JamomaMax3/releases/download/v3.0.0-alpha.1/Jamoma-3.0.0-alpha.1.zip'

  # The download page offers Jamoma 3 first: its zip is the first download button, before the Package Manager (Jamoma 1).
  def test_download_page_offers_jamoma_3_first
    compile('SITE_DEPRECATED' => nil)
    page = File.read(File.join(ROOT, 'output', 'download', 'index.html'))
    assert_equal ALPHA_ZIP, page[/<a href="([^"]+)"[^>]*class="btn btn-primary"/, 1]
    assert_operator page.index(ALPHA_ZIP), :<, page.index('Package Manager')
    assert_includes page, 'Max 9'
    assert_includes page, 'Max 9/Packages'
  end

  # The blue box on the download page holds Jamoma 3, as plain HTML (no textile marks left), not the Package Manager.
  def test_download_page_highlights_jamoma_3
    compile('SITE_DEPRECATED' => nil)
    page = File.read(File.join(ROOT, 'output', 'download', 'index.html'), encoding: 'UTF-8')
    box = page[%r{<div class="alert alert-info">(.*?)</div>}m, 1]
    assert_includes box, ALPHA_ZIP
    assert_includes box, '<ol>'
    refute_includes box, 'Install using Package Manager'
    refute_match(/":http|@Jamoma|\*Unblock\*/, box)
  end

  # The nightly builds page lists the alpha above the old automatic builds (the PHP listing of the server's folder).
  def test_nightly_builds_page_lists_the_alpha
    compile('SITE_DEPRECATED' => nil)
    page = File.read(File.join(ROOT, 'output', 'download', 'JamomaMax', 'nightly-builds', 'index.php'))
    assert_includes page, ALPHA_ZIP
    assert_operator page.index(ALPHA_ZIP), :<, page.index('<?php')
  end

  def test_blog_post_descriptions_are_usable
    compile('SITE_DEPRECATED' => nil)
    bad = Dir[File.join(ROOT, 'output', 'blog', '20*', 'index.html')].filter_map do |f|
      d = CGI.unescapeHTML(File.read(f, encoding: 'UTF-8')[/og:description" content="([^"]*)"/, 1].to_s)
      File.basename(File.dirname(f)) + ": #{d}" if d.length < 30 || d =~ /\AFirst posted|\AThis was first posted|\Ahttps?:|\A(Update|P=)/
    end
    assert_empty bad
    html = File.read(File.join(ROOT, 'output', 'blog', '2011-03-12-jamoma-modular-052-released', 'index.html'), encoding: 'UTF-8')
    assert_includes html, 'og:description" content="Jamoma Modular 0.5.2 for Mac is released.'
  end

  # The caption of the picture in this post was copied from the SpatDIF post; it now describes the picture, and the preview's alt text follows it.
  def test_swapping_versions_post_has_its_own_caption_and_alt_text
    compile('SITE_DEPRECATED' => nil)
    html = File.read(File.join(ROOT, 'output', 'blog', '2013-06-03-swapping-jamoma-versions', 'index.html'), encoding: 'UTF-8')
    text = 'A packages.txt file open in Max 6.1: a list of package folders, one of them commented out with a #.'
    refute_includes html, 'SpatDIF article in CMJ'
    assert_includes html, %(data-title="#{text}")
    assert_includes html, %(og:image:alt" content="#{text}")
    assert_includes html, %(twitter:image:alt" content="#{text}")
  end
end
