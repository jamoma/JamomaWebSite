# frozen_string_literal: true

# Builds a tiny copy of the site with one complete post and posts that lack
# optional fields (author, categories, created_at) and checks that the blog
# pages still render and the posts are written. Run: bundle exec ruby test/optional_attributes_test.rb
Encoding.default_external = Encoding::UTF_8
require 'minitest/autorun'
require 'tmpdir'
require 'fileutils'
require 'open3'

ROOT = File.expand_path('..', __dir__)

class OptionalAttributesTest < Minitest::Test
  def setup
    @dir = Dir.mktmpdir('jamoma-site')
    %w[lib layouts Rules config.yaml].each { |f| FileUtils.cp_r(File.join(ROOT, f), @dir) }
    blog = File.join(@dir, 'content', 'blog')
    FileUtils.mkdir_p(blog)
    %w[index.html archive.html feed.xml categories.html].each { |f| FileUtils.cp(File.join(ROOT, 'content', 'blog', f), blog) }
    File.write(File.join(@dir, 'content', 'index.textile'), "---\ntitle: Home\n---\n\nHello\n")
    post('2013-01-06-full', "title: Full\nkind: article\ncreated_at: 2013-01-06\nauthor: A & B\nh1: Full\ncategories:\n- one two\n- website\n")
    post('2013-01-07-no-author-or-categories', "title: Bare\nkind: article\ncreated_at: 2013-01-07\nh1: Bare\n")
    post('2013-01-08-ünïcode & space', "title: Kıvanç © test\nkind: article\ncreated_at: 2013-01-08\nauthor: Kıvanç\nh1: Kıvanç\ncategories:\n- website\n")
    post('2013-01-09-no-date', "title: Undated\nkind: article\nh1: Undated\n")
    @out, @status = Open3.capture2e({ 'LANG' => 'en_US.UTF-8' }, 'bundle', 'exec', 'nanoc', 'compile', chdir: @dir)
  end

  def teardown
    FileUtils.remove_entry(@dir)
  end

  def post(slug, front)
    d = File.join(@dir, 'content', 'blog', slug)
    FileUtils.mkdir_p(d)
    File.write(File.join(d, 'index.textile'), "---\n#{front}---\n\nSome *text* with 'quotes'.\n")
  end

  def out(*parts)
    File.join(@dir, 'output', *parts)
  end

  def test_compiles
    assert @status.success?, @out
  end

  def test_all_three_posts_are_written
    assert File.file?(out('blog', '2013-01-06-full', 'index.html'))
    assert File.file?(out('blog', '2013-01-07-no-author-or-categories', 'index.html'))
    assert File.file?(out('blog', '2013-01-08-ünïcode & space', 'index.html'))
  end

  def test_post_without_created_at_is_written_and_does_not_break_the_blog
    assert File.file?(out('blog', '2013-01-09-no-date', 'index.html'))
    assert File.file?(out('blog', 'archive', 'index.html'))
  end

  def test_category_with_space_gets_a_page
    assert File.file?(out('categories', 'one two', 'index.html'))
  end

  def test_unicode_survives
    html = File.read(out('blog', '2013-01-08-ünïcode & space', 'index.html'))
    assert_includes html, 'Kıvanç'
    assert_includes html, '©'
  end

  def test_blog_index_and_archive_list_the_bare_post
    assert_includes File.read(out('blog', 'archive', 'index.html')), 'Bare'
    assert File.file?(out('blog', 'feed.xml'))
  end
end
