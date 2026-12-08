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
    assert_includes out, '<div class="imageZoom"><a href="a.png" class="glightbox" data-gallery="textile">'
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
    assert_includes html, 'class="glightbox"'
    assert_includes html, 'data-title="Cap"'
    assert_includes html, 'data-gallery="fancybox"'
    refute_match(/fancybox-|data-fancybox/, html)
  end

  def test_fancy_image_context_names_the_gallery
    @item = Struct.new(:identifier).new('/blog/x/')
    html = fancyImage(@item, 'a.png', 'a.png', 'Cap', 'nathan')
    assert_includes html, 'data-gallery="nathan"'
  end
end
