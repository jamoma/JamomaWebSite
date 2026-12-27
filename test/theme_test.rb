# frozen_string_literal: true

# The site's colours follow the default theme of Max 9 (default.maxtheme). They are defined once, as --j-* variables in
# content/css/theme.css; this checks that they are Max's and that text stays readable (WCAG AA, 4.5:1) on them.
# Run: bundle exec ruby test/theme_test.rb
Encoding.default_external = Encoding::UTF_8
require 'minitest/autorun'

class ThemeTest < Minitest::Test
  ROOT = File.expand_path('..', __dir__)
  SHEETS = %w[content/css/theme.css content/css/styles.css preParsedContent/prism/prism.css].freeze

  def sheet(path)
    File.read(File.join(ROOT, path))
  end

  def colour(name)
    hex = sheet('content/css/theme.css')[/--j-#{name}:\s*#(\h{6})\s*;/, 1]
    assert hex, "theme.css must define --j-#{name}"
    hex.downcase
  end

  def luminance(hex)
    r, g, b = hex.scan(/../).map { |c| c.to_i(16) / 255.0 }.map { |v| v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055)**2.4 }
    (0.2126 * r) + (0.7152 * g) + (0.0722 * b)
  end

  def contrast(a, b)
    hi, lo = [luminance(a), luminance(b)].sort.reverse
    (hi + 0.05) / (lo + 0.05)
  end

  def test_colours_are_those_of_the_max_9_default_theme
    { 'patcher' => '3c3c3c', 'box' => '202020', 'blue' => '9ebef3', 'amber' => 'ebb554' }.each do |name, hex|
      assert_equal hex, colour(name), name
    end
  end

  def test_text_is_readable_on_the_page_and_on_boxes
    %w[text muted blue amber].each do |fg|
      %w[patcher box].each do |bg|
        assert_operator contrast(colour(fg), colour(bg)), :>=, 4.5, "#{fg} on #{bg}"
      end
    end
  end

  def test_text_on_coloured_buttons_is_readable
    %w[blue amber].each { |bg| assert_operator contrast(colour('button-text'), colour(bg)), :>=, 4.5, bg }
  end

  def test_nothing_of_the_old_light_palette_is_left
    old = /#(DDDDD9|C7C6B9|A6A7A6|67696D|3F4040|3A3E44|86898e|F26000|f5f5f5|f9f2f4|d9edf7|fcf8e3)\b|rgba?\(58, 62, 68|--bs-card-bg: #fff\b/i
    SHEETS.each { |path| assert_empty sheet(path).scan(old), path }
  end
end
