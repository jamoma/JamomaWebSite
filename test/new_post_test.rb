# frozen_string_literal: true

# scripts/new_post.rb: the folder name, the front matter and the command line.
# Run: bundle exec ruby test/new_post_test.rb
Encoding.default_external = Encoding::UTF_8
require 'minitest/autorun'
require 'tmpdir'
require 'fileutils'
require 'open3'
require 'yaml'
require 'date'

ROOT = File.expand_path('..', __dir__)
load File.join(ROOT, 'scripts', 'new_post.rb')

class NewPostTest < Minitest::Test
  def front_matter(path)
    YAML.safe_load(File.read(path, encoding: 'UTF-8')[/\A---\n(.*?)\n---\n/m, 1], permitted_classes: [Date])
  end

  def site_with_posts
    Dir.mktmpdir('site') do |root|
      FileUtils.mkdir_p(File.join(root, 'content', 'blog', '2016-02-24-old-post'))
      File.write(File.join(root, 'content', 'blog', '2016-02-24-old-post', 'index.textile'),
                 "---\ntitle: Old\nkind: article\ncreated_at: 2016-02-24\nlocation: Albi, France\nauthor: Julien Rabin\ncategories:\n- OSC\n- release\n---\nx\n")
      File.write(File.join(root, 'content', 'blog', '2016-03-01-newer.textile'), '') # not a folder: ignored
      yield root
    end
  end

  def test_slug_is_ascii_lower_case_with_hyphens
    assert_equal 'happy-new-website', NewPost.slugify('Happy New Website!')
    assert_equal 'ximena-alarcon', NewPost.slugify('Ximena Alarcón')
    assert_equal 'jamoma-0-6-0-a46', NewPost.slugify('  Jamoma 0.6.0-a46 ')
    assert_equal 'post', NewPost.slugify('???')
  end

  def test_norwegian_letters_are_transliterated
    assert_equal 'blah-bla-ae-o-a', NewPost.slugify('Blåh & BLA: æ ø å')
  end

  def test_front_matter_is_valid_yaml_even_with_colons_and_quotes
    text = NewPost.render(title: 'Jamoma: "modular" patching', date: Date.new(2026, 12, 8), author: 'Trond Lossius', location: 'Bergen, Norway',
                          categories: %w[release OSC], description: 'A: description')
    fm = YAML.safe_load(text[/\A---\n(.*?)\n---\n/m, 1], permitted_classes: [Date])
    assert_equal 'Jamoma: "modular" patching', fm['title']
    assert_equal 'Jamoma: "modular" patching', fm['h1']
    assert_equal 'article', fm['kind']
    assert_equal 'blog', fm['menu']
    assert_equal Date.new(2026, 12, 8), fm['created_at']
    assert_equal 'Bergen, Norway', fm['location']
    assert_equal 'Trond Lossius', fm['author']
    assert_equal %w[release OSC], fm['categories']
    assert_equal 'A: description', fm['description']
    assert_includes text, 'p(lead).'
  end

  def test_optional_fields_are_left_out_when_empty
    fm = YAML.safe_load(NewPost.render(title: 'T', date: Date.new(2026, 1, 2), author: 'A', location: '', categories: [], description: '')[/\A---\n(.*?)\n---\n/m, 1], permitted_classes: [Date])
    refute fm.key?('categories')
    refute fm.key?('description')
    refute fm.key?('location')
  end

  def test_categories_take_the_spelling_of_an_existing_one
    site_with_posts do |root|
      assert_equal %w[OSC release brand-new], NewPost.canonical_categories(%w[osc RELEASE brand-new], NewPost.existing_categories(root))
    end
  end

  def test_defaults_come_from_the_latest_post
    site_with_posts do |root|
      d = NewPost.defaults(root)
      assert_equal 'Albi, France', d[:location]
      assert_equal %w[OSC release], NewPost.existing_categories(root).first(2).sort
    end
  end

  def test_creates_the_folder_and_file_and_refuses_to_overwrite
    site_with_posts do |root|
      out, status = Open3.capture2e('ruby', File.join(ROOT, 'scripts', 'new_post.rb'), '--root', root, '--date', '2026-12-08',
                                    '--author', 'Trond Lossius', '--location', 'Bergen, Norway', '--categories', 'osc, release', 'My new: post')
      assert status.success?, out
      file = File.join(root, 'content', 'blog', '2026-12-08-my-new-post', 'index.textile')
      assert File.file?(file), out
      fm = front_matter(file)
      assert_equal 'My new: post', fm['title']
      assert_equal %w[OSC release], fm['categories']
      assert_includes out, 'content/blog/2026-12-08-my-new-post/index.textile'
      out2, status2 = Open3.capture2e('ruby', File.join(ROOT, 'scripts', 'new_post.rb'), '--root', root, '--date', '2026-12-08', 'My new: post')
      refute status2.success?
      assert_includes out2, 'already exists'
    end
  end

  def test_a_title_is_required_without_a_terminal
    site_with_posts do |root|
      out, status = Open3.capture2e('ruby', File.join(ROOT, 'scripts', 'new_post.rb'), '--root', root, stdin_data: '')
      refute status.success?
      assert_includes out, 'title'
    end
  end

  def test_a_bad_date_is_rejected
    site_with_posts do |root|
      out, status = Open3.capture2e('ruby', File.join(ROOT, 'scripts', 'new_post.rb'), '--root', root, '--date', '2026-13-45', 'T')
      refute status.success?
      assert_includes out, 'date'
    end
  end
end
