# frozen_string_literal: true

# The old pages (content/deprecated_pages/ and preParsedContent/modules) are only built on request:
# a plain compile must not write them into output/ (what is not built is not uploaded), and
# SITE_DEPRECATED=1 brings them back for previewing and editing.
# Run: bundle exec ruby test/build_test.rb  (compiles the site twice, about 5 seconds)
Encoding.default_external = Encoding::UTF_8
require 'minitest/autorun'
require 'fileutils'
require 'open3'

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
    assert File.exist?(File.join(ROOT, 'output', 'deprecated_pages', 'modular', 'index.html'))
    assert File.exist?(File.join(ROOT, 'output', 'tutorials', 'modules', 'jmod.cueManager.html'))
  ensure
    clear_old_output
    compile('SITE_DEPRECATED' => nil)
  end
end
