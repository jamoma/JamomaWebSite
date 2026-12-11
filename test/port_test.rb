# frozen_string_literal: true

# Unit tests for the site's own Ruby code (lib/). Run: bundle exec ruby test/port_test.rb
Encoding.default_external = Encoding::UTF_8
require 'minitest/autorun'
require 'nanoc'

ROOT = File.expand_path('..', __dir__)
Dir[File.join(ROOT, 'lib', '*.rb')].sort.each { |f| load f }  # same order Nanoc loads them

class PortTest < Minitest::Test
  # The old filter returned only its second gsub (the !image! rewrite); the
  # first one (figure pointers) was computed and thrown away. Keep that.
  def test_pretextile_keeps_only_image_rewrite
    out = PreTextileFilter.new({}).run('(1) see !a.png!')
    assert_includes out, '<div class="imageZoom"><a href="a.png" class="glightbox fancybox" data-gallery="textile">'
    refute_includes out, 'figurePointer'
    assert_includes out, '(1) see'
  end

  def test_argh_unescapes_quotes
    assert_equal %q{'"}, Argh.new({}).run('&#39;&quot;')
  end

  def test_blog_route_rejects_undated_identifier
    assert_raises(RuntimeError) { blog_route(Struct.new(:identifier).new('/about/')) }
  end

  def test_item_title_has_fallback
    item = Struct.new(:attributes).new({})
    assert_match(/No title/, item_title(item))
  end

  def test_fancy_image_renders_link_and_thumb
    @item = Struct.new(:identifier).new('/blog/2013-01-06-x/')
    html = fancyImage(@item, 'a.png', 'b.png', 'Cap')
    assert_includes html, 'href="/blog/2013-01-06-x/a.png"'
    assert_includes html, 'src="/blog/2013-01-06-x/b.png"'
    assert_includes html, 'title="Cap"'
    assert_includes html, 'class="glightbox fancybox"'  # browsers with the old cached styles.css only know .fancybox
    assert_includes html, 'data-title="Cap"'
    assert_includes html, 'data-gallery="fancybox"'
    refute_match(/fancybox-|data-fancybox/, html)
  end

  def test_fancy_image_context_names_the_gallery
    @item = Struct.new(:identifier).new('/blog/x/')
    html = fancyImage(@item, 'a.png', 'a.png', 'Cap', 'nathan')
    assert_includes html, 'data-gallery="nathan"'
  end

  def test_asset_url_changes_with_the_file_content
    require 'digest'
    css = File.join(ROOT, 'content', 'css', 'styles.css')
    expected = Digest::MD5.hexdigest(File.binread(css))[0, 8]
    assert_equal "/css/styles.css?v=#{expected}", asset_url('/css/styles.css')
  end

  def test_asset_url_leaves_unknown_files_alone
    assert_equal '/css/nope.css', asset_url('/css/nope.css')
  end

  # jamoma.org without www redirects (301) to the same path on https://www.jamoma.org. The rule sits in <IfModule mod_rewrite.c>,
  # so a server without mod_rewrite ignores it instead of failing every request with a 500.
  # HSTS: browsers that have seen jamoma.org use https only, for a year. Not for subdomains (api.jamoma.org and any future
  # one decide for themselves), not preloaded. Inside IfModule, so a server without mod_headers ignores it.
  def test_hsts_header_is_set
    rules = File.read(File.join(ROOT, 'content', '.htaccess'))
    block = rules[%r{^<IfModule mod_headers\.c>\n(.*?)^</IfModule>}m, 1]
    refute_nil block, 'the header must be inside <IfModule mod_headers.c>'
    assert_match(/^\s*Header always set Strict-Transport-Security "max-age=31536000"$/, block)
  end

  def test_bare_domain_redirects_to_www
    rules = File.read(File.join(ROOT, 'content', '.htaccess'))
    block = rules[%r{^<IfModule mod_rewrite\.c>\n(.*?)^</IfModule>}m, 1]
    refute_nil block, 'the rewrite rules must be inside <IfModule mod_rewrite.c>'
    assert_match(/^\s*RewriteEngine On$/, block)
    assert_match(/^\s*RewriteCond %\{HTTP_HOST\} \^jamoma\\\.org\$ \[NC\]$/, block)
    assert_match(%r{^\s*RewriteRule \^\(\.\*\)\$ https://www\.jamoma\.org/\$1 \[R=301,L\]$}, block)
    refute_match(/^\s*Rewrite/, rules.sub(block, ''), 'no rewrite rules outside the IfModule block')
  end

  # Links use https. The http:// links left are dead (scripts/known_dead_links.txt) or listed in scripts/http_links.txt
  # (sites without https, and dead links that stay as written). A new http:// link fails here: write it with https.
  def test_http_links_are_only_the_listed_ones
    listed = %w[known_dead_links.txt http_links.txt].flat_map do |name|
      File.readlines(File.join(ROOT, 'scripts', name), chomp: true).map(&:strip).reject { |l| l.empty? || l.start_with?('#') }
    end
    files = Dir[File.join(ROOT, 'content', '**', '*.{textile,html,md}')].reject { |f| f.include?('/deprecated_pages/') } +
            Dir[File.join(ROOT, 'layouts', '**', '*.html')]
    found = files.flat_map do |f|
      File.read(f, encoding: 'UTF-8').scan(%r{(?<![/\w])http://[^\s"'<>)\]]+}).map { |u| u.sub(/[.,;:!?]+\z/, '') }
                .reject { |u| u.start_with?('http://web.archive.org', 'http://www.w3.org') }
                .map { |u| "#{f.sub(ROOT + '/', '')}: #{u}" unless listed.include?(u) }.compact
    end
    assert_empty found, 'write these links with https (or list them in scripts/http_links.txt if the site has no https)'
  end

  # Dependabot opens a pull request each month when a GitHub Action or a gem has a new version (CI then tests it).
  def test_dependabot_watches_actions_and_gems
    require 'yaml'
    config = YAML.safe_load(File.read(File.join(ROOT, '.github', 'dependabot.yml')))
    assert_equal 2, config['version']
    ecosystems = config['updates'].to_h { |u| [u['package-ecosystem'], u] }
    %w[github-actions bundler].each do |eco|
      refute_nil ecosystems[eco], "#{eco} is not watched"
      assert_equal '/', ecosystems[eco]['directory']
      assert_equal 'monthly', ecosystems[eco].dig('schedule', 'interval')
    end
  end

  def test_old_tutorials_are_taken_offline_by_htaccess
    rules = File.read(File.join(ROOT, 'content', '.htaccess'))
    assert_match(%r{^RedirectMatch 404 \^/tutorials\(/\|\$\)$}, rules)
    assert_match(%r{^Redirect 301 /download/0\.6/ }, rules)  # the existing redirect stays
  end

  # Of the old pages only the tutorials are kept (to be updated); the rest were removed (they are in the git history).
  # There is no newsletter any more; the privacy page only speaks of the mailing lists.
  def test_privacy_page_does_not_mention_a_newsletter
    refute_match(/newsletter/i, File.read(File.join(ROOT, 'content', 'privacy', 'index.html'), encoding: 'UTF-8'))
  end

  # redmine.jamoma.org (the old bug tracker and wiki) is gone. Only blog posts, kept as history, may still link to it.
  def test_only_blog_posts_link_to_redmine
    files = Dir[File.join(ROOT, 'content', '**', '*.{textile,html,md}')].reject { |f| f.include?('/content/blog/') } +
            Dir[File.join(ROOT, 'layouts', '**', '*.html')]
    bad = files.select { |f| File.read(f, encoding: 'UTF-8').include?('redmine.jamoma.org') }
    assert_empty bad.map { |f| f.sub(ROOT + '/', '') }
  end

  # The favicon kit's code sample (/images/favicon/code/, removed from the repository) stays on the server: it is offline.
  def test_favicon_code_sample_is_offline
    patterns = offline_patterns
    %w[/images/favicon/code /images/favicon/code/].each { |path| assert patterns.any? { |re| re.match?(path) }, path }
    refute patterns.any? { |re| re.match?('/images/favicon/favicon-32x32.png') }, 'the icons stay online'
  end

  def test_only_the_old_tutorials_are_kept
    assert_equal %w[tutorials], Dir.children(File.join(ROOT, 'content', 'deprecated_pages')).reject { |n| n.start_with?('.') }.sort
  end

  def test_deprecated_pages_are_offline_but_the_current_site_is_not
    patterns = offline_patterns
    %w[/deprecated_pages /deprecated_pages/ /deprecated_pages/modular/ /deprecated_pages/tutorials/sound-fx-modules/].each do |path|
      assert patterns.any? { |re| re.match?(path) }, "#{path} should be offline"
    end
    %w[/ /max/ /max/tutorials/ /pd/tutorials/ /blog/ /about/team/ /cplusplus/].each do |path|
      refute patterns.any? { |re| re.match?(path) }, "#{path} must stay online"
    end
  end

  OLD_PAGES = %w[team core projects issues newsletter support modular overview sources forum-users forum-developers].freeze

  def offline_patterns
    File.read(File.join(ROOT, 'content', '.htaccess')).scan(/^RedirectMatch 404 (\S+)$/).flatten.map { |re| Regexp.new(re) }
  end

  def test_old_root_pages_are_offline_but_their_current_versions_are_not
    patterns = offline_patterns
    OLD_PAGES.each do |name|
      ["/#{name}", "/#{name}/", "/#{name}/index.html", "/#{name}/images/x.png"].each do |path|
        assert patterns.any? { |re| re.match?(path) }, "#{path} should be offline"
      end
    end
    %w[/about/team/ /about/support/ /community/ /cplusplus/ /max/ /max/tutorials/ /blog/ /download/].each do |path|
      refute patterns.any? { |re| re.match?(path) }, "#{path} must stay online"
    end
  end

  def test_no_blog_post_links_to_the_offline_pages_that_have_a_current_version
    pattern = %r{:(https?://(www\.)?jamoma\.org)?/(team|support|forum-developers|forum-users)/|href="(https?://(www\.)?jamoma\.org)?/(team|support|forum-developers|forum-users)/}
    bad = Dir[File.join(ROOT, 'content', 'blog', '**', '*.{textile,html}')].select { |f| File.read(f, encoding: 'UTF-8') =~ pattern }
    assert_empty bad.map { |f| f.sub(ROOT + '/', '') }, 'use /about/team/, /about/support/, /community/'
  end

  def test_no_page_links_to_the_offline_pages_that_have_no_replacement
    pattern = %r{":(?:https?://(?:www\.)?jamoma\.org)?/(?:core|projects|newsletter|issues)(?:/|(?![\w-]))|href="(?:https?://(?:www\.)?jamoma\.org)?/(?:core|projects|newsletter|issues)(?:/|(?![\w-]))}
    bad = Dir[File.join(ROOT, 'content', '**', '*.{textile,html}')].reject { |f| f.include?('/deprecated_pages/') }
                                                              .select { |f| File.read(f, encoding: 'UTF-8') =~ pattern }
    assert_empty bad.map { |f| f.sub(ROOT + '/', '') }, 'these link to /core/, /projects/, /newsletter/ or /issues/ (offline)'
  end

  # The two forum pages (/forums/users/, /forums/developers/) became one page, /community/; the old addresses redirect to it.
  def test_old_forum_pages_redirect_to_the_community_page
    rules = File.read(File.join(ROOT, 'content', '.htaccess')).scan(/^RedirectMatch 301 (\S+) (\S+)$/)
    %w[/forums /forums/ /forums/users/ /forums/developers/ /forums/users/index.html].each do |path|
      rule = rules.find { |re, _| Regexp.new(re).match?(path) }
      refute_nil rule, "#{path} should redirect"
      assert_equal 'https://www.jamoma.org/community/', rule[1], path
    end
    refute rules.any? { |re, _| Regexp.new(re).match?('/community/') }, '/community/ must not redirect'
  end

  def test_no_page_links_to_the_old_forum_pages
    pattern = %r{(?::|href=")(?:https?://(?:www\.)?jamoma\.org)?/forums(?:/|(?![\w-]))}
    files = Dir[File.join(ROOT, 'content', '**', '*.{textile,html}')] + Dir[File.join(ROOT, 'layouts', '*.html')]
    bad = files.reject { |f| f.include?('/deprecated_pages/') }.select { |f| File.read(f, encoding: 'UTF-8') =~ pattern }
    assert_empty bad.map { |f| f.sub(ROOT + '/', '') }, 'the forum pages are now /community/'
  end

  def test_no_page_links_to_the_old_forum_address
    pattern = %r{(?::|href=")(?:https?://(?:www\.)?jamoma\.org)?/forum(?:/|(?![\w-]))}
    bad = Dir[File.join(ROOT, 'content', '**', '*.{textile,html}')].select { |f| File.read(f, encoding: 'UTF-8') =~ pattern }
    assert_empty bad.map { |f| f.sub(ROOT + '/', '') }, '/forum/ is gone: link to /community/'
  end

  # The old repositories were merged into JamomaCore (or deleted); `dev` is gone.
  def test_no_page_links_to_dead_github_repositories_or_branches
    pattern = %r{github\.com/(?:tap/Jamoma|jamoma/(?:JamomaModular|JamomaDSP|ObjectiveMax|Plugtastic)\b)|JamomaCore/(?:blob|tree)/dev\b|JamomaDoc/archives|Shared/jamomalib\.rb}
    bad = Dir[File.join(ROOT, 'content', '**', '*.{textile,html}')].reject { |f| f.include?('/deprecated_pages/') }
                                                              .select { |f| File.read(f, encoding: 'UTF-8').lines.any? { |l| l =~ pattern && l !~ /^(url = |\s*url = )/ } }
    assert_empty bad.map { |f| f.sub(ROOT + '/', '') }, 'dead GitHub link: use jamoma/JamomaCore (master) or drop the link'
  end

  # Dead external links are replaced by Wayback Machine snapshots (test/archived_urls.json: original => snapshot).
  def test_dead_external_links_point_to_their_wayback_snapshot
    require 'json'
    map = JSON.parse(File.read(File.join(ROOT, 'test', 'archived_urls.json'), encoding: 'UTF-8'))
    files = Dir[File.join(ROOT, 'content', '**', '*.{textile,html}')].reject { |f| f.include?('/deprecated_pages/') }
    bad = []
    files.each do |f|
      text = File.read(f, encoding: 'UTF-8')
      map.each_key do |url|
        [url, url.gsub('&', '&amp;')].uniq.each do |u|
          bad << "#{f.sub(ROOT + '/', '')}: #{u}" if text =~ /(?<![\/\w])#{Regexp.escape(u)}(?![\w\/%~#?&=-]|\.\w|\":|<\/a>)/
        end
      end
    end
    assert_empty bad, 'link to the snapshot in test/archived_urls.json instead'
    assert(map.values.all? { |v| v.start_with?('https://web.archive.org/web/') })
  end

  # Links that redirect to a new home use the new address (test/redirected_urls.json: old => new).
  def test_redirected_external_links_use_their_new_address
    require 'json'
    map = JSON.parse(File.read(File.join(ROOT, 'test', 'redirected_urls.json'), encoding: 'UTF-8'))
    files = Dir[File.join(ROOT, 'content', '**', '*.{textile,html}')].reject { |f| f.include?('/deprecated_pages/') }
    bad = []
    files.each do |f|
      text = File.read(f, encoding: 'UTF-8')
      map.each_key { |url| bad << "#{f.sub(ROOT + '/', '')}: #{url}" if text =~ /(?<![\/\w])#{Regexp.escape(url)}\/?(?![\w\/%~#?&=-]|\.\w|\":|<\/a>)/ }
    end
    assert_empty bad, 'use the new address from test/redirected_urls.json'
  end

  # Open Graph / Twitter card tags of the head layout (lib/open_graph.rb).
  def test_open_graph_tags
    html = open_graph_tags(title: 'Jamoma "0.6" <b>& more</b>', url: 'https://jamoma.org/blog/x/', description: "A  \n lead <em>text</em> & more", type: 'article')
    assert_includes html, '<meta property="og:title" content="Jamoma &quot;0.6&quot; &amp; more">'
    assert_includes html, '<meta property="og:type" content="article">'
    assert_includes html, '<meta property="og:url" content="https://jamoma.org/blog/x/">'
    assert_includes html, '<meta property="og:description" content="A lead text &amp; more">'
    assert_includes html, '<meta property="og:site_name" content="Jamoma">'
    assert_includes html, '<meta property="og:image" content="https://jamoma.org/images/og-image.png">'
    assert_includes html, '<meta name="twitter:card" content="summary_large_image">'
  end

  def test_open_graph_description_is_cut_at_a_word_and_has_a_fallback
    long = open_graph_tags(title: 't', url: 'u', description: ('word ' * 100))
    desc = long[/og:description" content="([^"]*)"/, 1]
    assert_operator desc.length, :<=, 200
    assert desc.end_with?('word…'), desc
    assert_includes open_graph_tags(title: 't', url: 'u', description: ' '), 'og:description" content="Jamoma'
  end

  # og:image comes from the first picture in the page (lib/open_graph.rb).
  def test_open_graph_image_prefers_the_full_size_picture_linked_from_the_thumbnail
    html = '<p>x</p><div class="imageZoom"><a href="images/big.png" class="glightbox"><img src="images/small.png" alt=""></a></div><img src="/images/other.png">'
    assert_equal 'https://jamoma.org/blog/post/images/big.png', open_graph_image(html, 'https://jamoma.org/blog/post/')
  end

  def test_open_graph_image_uses_the_first_plain_picture_and_resolves_addresses
    assert_equal 'https://jamoma.org/images/a.jpg', open_graph_image('<img class="x" src="/images/a.jpg"><img src="/images/b.jpg">', 'https://jamoma.org/blog/post/')
    assert_equal 'https://jamoma.org/cplusplus/images/c.png', open_graph_image('<img src="images/c.png">', 'https://jamoma.org/cplusplus/')
    # pictures from other sites are badges and widgets (some long dead), not the page's own picture
    assert_equal 'https://www.jamoma.org/own.png', open_graph_image('<img src="https://example.com/p.png"><img src="//example.com/q.png"><img src="https://www.jamoma.org/own.png">', 'https://jamoma.org/x/')
  end

  def test_open_graph_image_skips_pictures_a_preview_cannot_show_and_may_find_none
    assert_equal 'https://jamoma.org/y.png', open_graph_image('<img src="/x.svg"><img src="data:image/gif;base64,AAAA"><img src="/y.png">', 'https://jamoma.org/')
    assert_nil open_graph_image('<p>no pictures</p>', 'https://jamoma.org/')
    assert_nil open_graph_image(nil, 'https://jamoma.org/')
  end

  def test_open_graph_tags_use_the_given_image_and_fall_back_to_the_default
    assert_includes open_graph_tags(title: 't', url: 'u', image: 'https://jamoma.org/blog/p/i.png'), '<meta property="og:image" content="https://jamoma.org/blog/p/i.png">'
    assert_includes open_graph_tags(title: 't', url: 'u', image: '/images/a.png'), 'content="https://jamoma.org/images/a.png"'
  end

  # The large Twitter card crops to a wide picture: only wide pictures get it, others the small thumbnail card.
  def test_image_size_reads_png_jpeg_and_gif_headers
    png = "\x89PNG\r\n\x1a\n".b + [13].pack('N') + 'IHDR'.b + [900, 450].pack('NN') + "\x08\x06\x00\x00\x00".b
    jpeg = "\xFF\xD8".b + "\xFF\xE0".b + [16].pack('n') + ("\x00".b * 14) + "\xFF\xC0".b + [17].pack('n') + "\x08".b + [300, 600].pack('nn') + ("\x00".b * 10)
    gif = 'GIF89a'.b + [40, 20].pack('vv') + "\x00\x00\x00".b
    assert_equal [900, 450], open_graph_image_size(png)
    assert_equal [600, 300], open_graph_image_size(jpeg)
    assert_equal [40, 20], open_graph_image_size(gif)
    assert_nil open_graph_image_size('not an image'.b)
    assert_nil open_graph_image_size(''.b)
  end

  def test_image_size_of_the_real_pictures
    assert_equal [1200, 630], open_graph_image_size(File.binread(File.join(ROOT, 'content/images/og-image.png')))
    assert_equal [900, 900], open_graph_image_size(File.binread(File.join(ROOT, 'content/blog/2013-01-06-happy-new-web-site/images/cal.png')))
    w, h = open_graph_image_size(File.binread(File.join(ROOT, 'content/blog/2016-02-11-ximena-alcaron/images/PhotoXimena.jpg')))
    assert_operator w, :>, 0
    assert_operator h, :>, 0
  end

  def test_card_is_large_only_for_wide_pictures
    assert_equal 'summary_large_image', open_graph_card([1200, 630])
    assert_equal 'summary_large_image', open_graph_card([1500, 1000])
    assert_equal 'summary', open_graph_card([900, 900])
    assert_equal 'summary_large_image', open_graph_card([600, 300])
    assert_equal 'summary', open_graph_card([590, 300]) # wide but too small: the large card would blow it up
    assert_equal 'summary', open_graph_card([279, 178])
    assert_equal 'summary', open_graph_card([600, 800])
    assert_equal 'summary', open_graph_card(nil)
  end

  def test_card_of_a_picture_on_the_site_is_read_from_its_file
    assert_equal 'summary', open_graph_card_for('https://jamoma.org/blog/2013-01-06-happy-new-web-site/images/cal.png')
    assert_equal 'summary_large_image', open_graph_card_for('https://jamoma.org/images/og-image.png')
    assert_equal 'summary', open_graph_card_for('https://jamoma.org/images/does-not-exist.png')
    assert_equal 'summary', open_graph_card_for('https://example.com/p.png')
  end

  def test_open_graph_tags_set_the_given_card
    assert_includes open_graph_tags(title: 't', url: 'u', card: 'summary'), '<meta name="twitter:card" content="summary">'
    assert_includes open_graph_tags(title: 't', url: 'u'), '<meta name="twitter:card" content="summary_large_image">'
  end

  def test_open_graph_text_drops_scripts_styles_and_non_breaking_spaces
    assert_equal 'a b c', open_graph_text('a&nbsp;b <style>p { color: red }</style><script>var x = 1;</script>&#160;c')
    assert_equal 'Tom & Jerry', open_graph_text('<b>Tom</b> &amp; Jerry')
  end

  def test_open_graph_first_paragraph_skips_empty_ones
    html = '<p>&nbsp;</p><p class="x"> </p><p><style>.a{}</style></p><p>The <em>real</em> one.</p><p>Another.</p>'
    assert_equal 'The <em>real</em> one.', open_graph_first_paragraph(html)
    assert_nil open_graph_first_paragraph('<h1>none</h1>')
    assert_nil open_graph_first_paragraph(nil)
  end

  def test_open_graph_excerpt_does_not_end_on_a_colon
    assert_equal 'We now have feeds.', open_graph_excerpt('We now have feeds:')
    assert_equal 'Fine.', open_graph_excerpt('Fine.')
    cut = open_graph_excerpt(('word ' * 40) + 'lead in: ' + ('more ' * 40))
    refute cut.end_with?(':')
  end

  # Textile block modifiers are lower case: "P=." is not one and shows up as text on the page.
  def test_no_page_has_a_capital_textile_block_modifier
    bad = Dir[File.join(ROOT, 'content', '**', '*.textile')].select { |f| File.read(f, encoding: 'UTF-8') =~ /^P[=<>]?\.(\s|\z)/ }
    assert_empty bad.map { |f| f.sub(ROOT + '/', '') }, 'use p=. (lower case)'
  end

  # Alt text for the preview picture: the alt of the picture chosen, if it says something; else the page title.
  def test_open_graph_image_alt_is_the_alt_of_the_chosen_picture
    html = '<a href="images/big.png" class="glightbox"><img alt="A calendar &amp; a page" src="images/small.png"></a>'
    assert_equal 'A calendar & a page', open_graph_image_alt(html, 'https://jamoma.org/blog/p/')
    assert_equal 'Jamoma', open_graph_image_alt('<img src="/a.png" alt="Jamoma">', 'https://jamoma.org/')
  end

  def test_open_graph_image_alt_ignores_alt_text_that_is_only_a_file_name
    assert_nil open_graph_image_alt('<img src="/a.png" alt="images/cal.png">', 'https://jamoma.org/')
    assert_nil open_graph_image_alt('<img src="/a.png" alt="cal-thumb.png">', 'https://jamoma.org/')
    assert_nil open_graph_image_alt('<img src="/a.png" alt="">', 'https://jamoma.org/')
    assert_nil open_graph_image_alt('<img src="/a.png">', 'https://jamoma.org/')
    assert_nil open_graph_image_alt('<p>none</p>', 'https://jamoma.org/')
  end

  def test_open_graph_tags_have_alt_text_and_the_size_of_the_picture
    html = open_graph_tags(title: 'My <b>post</b>', url: 'u', image: '/images/og-image.png', image_alt: 'A "picture"')
    assert_includes html, '<meta property="og:image:alt" content="A &quot;picture&quot;">'
    assert_includes html, '<meta name="twitter:image:alt" content="A &quot;picture&quot;">'
    assert_includes html, '<meta property="og:image:width" content="1200">'
    assert_includes html, '<meta property="og:image:height" content="630">'
    # no alt given for a picture of the page: the title
    assert_includes open_graph_tags(title: 'My <b>post</b>', url: 'u', image: '/blog/2013-01-06-happy-new-web-site/images/cal.png'), '<meta property="og:image:alt" content="My post">'
    # the default picture has a description of its own
    assert_includes open_graph_tags(title: 't', url: 'u'), %(<meta property="og:image:alt" content="#{OpenGraphHelper::DEFAULT_IMAGE_ALT}">)
    # a picture of unknown size: no width and height
    refute_includes open_graph_tags(title: 't', url: 'u', image: 'https://example.com/x.png'), 'og:image:width'
  end
end
