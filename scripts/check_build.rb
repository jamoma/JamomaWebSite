#!/usr/bin/env ruby
# frozen_string_literal: true

# Checks a compiled site in output/:
#  1. every path in scripts/live_urls.txt maps to a file;
#  2. every internal href/src of the home page, the blog archive and one blog
#     post resolves to a file (fragments and query strings ignored).
# Usage: ruby scripts/check_build.rb [output_dir]   Exit 0 = all good.
Encoding.default_external = Encoding::UTF_8
require 'uri'
require 'cgi'

ROOT = File.expand_path('..', __dir__)
OUT = File.expand_path(ARGV[0] || File.join(ROOT, 'output'))

# Maps a site path to the file that serves it, or nil.
def file_for(path)
  rel = CGI.unescape(path.sub(%r{\A/}, ''))
  candidates = [rel, File.join(rel, 'index.html'), File.join(rel, 'index.php')]
  # The case must match too: macOS and Windows find /fancybox/ when the folder is fancyBox, the web server does not.
  candidates.map { |c| File.join(OUT, c) }.find { |f| File.file?(f) && File.realpath(f) == File.join(File.realpath(OUT), f.delete_prefix(OUT + '/')) }
end

KNOWN = File.exist?(File.join(ROOT, 'scripts', 'known_broken.txt')) ? File.readlines(File.join(ROOT, 'scripts', 'known_broken.txt'), chomp: true).reject { |l| l.empty? || l.start_with?('#') } : []
problems = []
unless File.directory?(OUT)
  warn "No output directory at #{OUT}: compile first."
  exit 1
end

File.readlines(File.join(ROOT, 'scripts', 'live_urls.txt'), chomp: true).reject(&:empty?).each do |url|
  problems << "missing: #{url}" unless file_for(url)
end

Dir.glob(File.join(ROOT, 'content', 'blog', '20*', 'index.*')).each do |f|
  slug = File.basename(File.dirname(f))
  problems << "post not built: #{slug}" unless File.file?(File.join(OUT, 'blog', slug, 'index.html'))
end

pages = ['/', '/blog/archive/']
post = File.readlines(File.join(ROOT, 'scripts', 'live_urls.txt'), chomp: true).find { |u| u =~ %r{\A/blog/20} }
pages << post if post
pages.each do |page|
  file = file_for(page) or next
  html = File.read(file, encoding: 'UTF-8')
  html.scan(/(?:href|src)="([^"]+)"/).flatten.map { |r| CGI.unescapeHTML(r) }.each do |ref|
    next if KNOWN.include?(ref)
    next if ref.start_with?('#', 'mailto:', 'http:', 'https:', '//', 'javascript:', 'data:')
    path = ref.sub(/[#?].*\z/, '')
    next if path.empty?
    path = File.join(File.dirname(page + 'x'), path) unless path.start_with?('/')
    path = File.expand_path(path, '/')
    problems << "broken link on #{page}: #{ref}" unless file_for(path)
  end
end

problems.uniq.each { |p| puts p }
puts problems.empty? ? 'check_build: OK' : "check_build: #{problems.uniq.size} problem(s)"
exit(problems.empty? ? 0 : 1)
