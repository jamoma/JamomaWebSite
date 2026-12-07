#!/usr/bin/env ruby
# frozen_string_literal: true

# Compares the compiled site in output/ with the live site, page by page.
# Usage: ruby scripts/compare_live.rb [--base https://jamoma.org] [--out output]
# Prints SAME, DIFF (with a unified diff) or MISSING per URL in scripts/live_urls.txt.
# Whitespace and the <meta name="generator"> line are ignored. Exit 1 if any MISSING.
Encoding.default_external = Encoding::UTF_8
require 'net/http'
require 'uri'
require 'open3'
require 'tempfile'
require 'cgi'

ROOT = File.expand_path('..', __dir__)
base = 'https://jamoma.org'
out = File.join(ROOT, 'output')
args = ARGV.dup
while (a = args.shift)
  case a
  when '--base' then base = args.shift
  when '--out' then out = File.expand_path(args.shift)
  end
end

def normalise(text)
  text.gsub(/<meta name="generator"[^>]*>/, '').lines.map { |l| l.gsub(/\s+/, ' ').strip }.reject(&:empty?).join("\n") + "\n"
end

def local_file(out, path)
  rel = CGI.unescape(path.sub(%r{\A/}, ''))
  [rel, File.join(rel, 'index.html'), File.join(rel, 'index.php')].map { |c| File.join(out, c) }.find { |f| File.file?(f) }
end

missing = 0
File.readlines(File.join(ROOT, 'scripts', 'live_urls.txt'), chomp: true).reject(&:empty?).each do |url|
  file = local_file(out, url)
  unless file
    puts "MISSING #{url}"
    missing += 1
    next
  end
  uri = URI.join(base + '/', url.sub(%r{\A/}, '').split('/').map { |s| URI.encode_www_form_component(s).gsub('+', '%20') }.join('/') + (url.end_with?('/') ? '/' : ''))
  res = Net::HTTP.get_response(uri)
  live = normalise(res.body.to_s.force_encoding('UTF-8'))
  mine = normalise(File.read(file, encoding: 'UTF-8'))
  if live == mine
    puts "SAME    #{url}"
  else
    puts "DIFF    #{url}"
    Tempfile.create('live') do |a|
      Tempfile.create('mine') do |b|
        a.write(live); a.flush; b.write(mine); b.flush
        d, = Open3.capture2('diff', '-u', a.path, b.path)
        puts d.lines.first(40).join
      end
    end
  end
end
exit(missing.zero? ? 0 : 1)
