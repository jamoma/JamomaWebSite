# frozen_string_literal: true

# scripts/check_build.rb must notice a link whose upper/lower case does not match the file:
# macOS finds /fancybox/ when the folder is fancyBox, the web server does not.
# Run: bundle exec ruby test/check_build_test.rb
Encoding.default_external = Encoding::UTF_8
require 'minitest/autorun'
require 'tmpdir'
require 'fileutils'
require 'open3'

ROOT = File.expand_path('..', __dir__)

class CheckBuildTest < Minitest::Test
  def with_site(link)
    Dir.mktmpdir('out') do |out|
      FileUtils.mkdir_p(File.join(out, 'fancyBox', 'lib'))
      File.write(File.join(out, 'fancyBox', 'lib', 'x.js'), '//')
      File.write(File.join(out, 'index.html'), %(<script src="#{link}"></script>))
      FileUtils.mkdir_p(File.join(out, 'blog', 'archive'))
      File.write(File.join(out, 'blog', 'archive', 'index.html'), '')
      yield out
    end
  end

  def run_check(out)
    Open3.capture2e('ruby', File.join(ROOT, 'scripts', 'check_build.rb'), out)
  end

  def test_wrong_case_link_is_reported
    with_site('/fancybox/lib/x.js') do |out|
      text, = run_check(out)
      assert_match(%r{broken link on /: /fancybox/lib/x\.js}, text)
    end
  end

  def test_right_case_link_is_not_reported
    with_site('/fancyBox/lib/x.js') do |out|
      text, = run_check(out)
      refute_match(/broken link on \//, text)
    end
  end
end
