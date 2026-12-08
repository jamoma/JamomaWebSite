#!/usr/bin/env ruby
# frozen_string_literal: true

# Checks the external links of a compiled site in output/.
#  dead      (404, 410, no such host, connection refused): reported, exit status 1 unless listed in scripts/known_dead_links.txt
#  uncertain (401, 403, 429, 5xx, timeouts: often a site that blocks scripts): reported as a warning only
# Usage: ruby scripts/check_external_links.rb [output_dir]
Encoding.default_external = Encoding::UTF_8
require 'net/http'
require 'uri'
require 'cgi'
require 'openssl'
require 'socket'

module ExternalLinks
  OWN_HOSTS = %w[jamoma.org www.jamoma.org].freeze
  # Hosts that are not worth asking: the archive rate-limits, and they are what the dead links were replaced by.
  SKIP_HOSTS = %w[web.archive.org].freeze

  # Unique external http(s) links of an HTML string: entities unescaped, fragments dropped, own site left out.
  def self.extract(html)
    html.scan(/href\s*=\s*["']([^"']+)["']/i).flatten.map { |h| CGI.unescapeHTML(h).sub(/#.*\z/, '') }
        .select { |u| u =~ %r{\Ahttps?://}i }
        .reject { |u| (host = URI.parse(u).host rescue nil).nil? || OWN_HOSTS.include?(host) }
        .uniq
  end

  # :ok, :dead or :uncertain for an HTTP status or one of :dns, :refused, :timeout, :error.
  def self.judge(result)
    case result
    when 200..399 then :ok
    when 404, 410, :dns, :refused then :dead
    else :uncertain
    end
  end

  # HTTP status of a link after following up to 5 redirects (HEAD, then GET when HEAD is refused), or an error symbol.
  def self.status(url, redirects = 5)
    uri = URI.parse(url)
    [Net::HTTP::Head, Net::HTTP::Get].each do |verb|
      code = request(uri, verb)
      return code if code.is_a?(Symbol)
      if code.between?(300, 399) && @location
        return :error if redirects.zero?
        return status(URI.join(uri, @location).to_s, redirects - 1)
      end
      return code unless [403, 405, 501].include?(code) && verb == Net::HTTP::Head
    end
  rescue URI::Error
    :error
  end

  def self.request(uri, verb)
    @location = nil
    http = Net::HTTP.new(uri.host, uri.port)
    http.use_ssl = uri.scheme == 'https'
    http.open_timeout = http.read_timeout = 15
    res = http.start { |h| h.request(verb.new(uri.request_uri, 'User-Agent' => 'Mozilla/5.0 (jamoma.org link check)')) }
    @location = res['location']
    res.code.to_i
  rescue SocketError then :dns
  rescue Errno::ECONNREFUSED then :refused
  rescue Net::OpenTimeout, Net::ReadTimeout, Timeout::Error then :timeout
  rescue StandardError then :error
  end
end

if $PROGRAM_NAME == __FILE__
  root = File.expand_path('..', __dir__)
  out = File.expand_path(ARGV[0] || File.join(root, 'output'))
  abort "No output directory at #{out}: compile first." unless File.directory?(out)
  known_file = File.join(root, 'scripts', 'known_dead_links.txt')
  known = File.exist?(known_file) ? File.readlines(known_file, chomp: true).reject { |l| l.empty? || l.start_with?('#') } : []

  pages = Hash.new { |h, k| h[k] = [] }
  Dir.glob(File.join(out, '**', '*.html')).each do |f|
    next if f.include?('/prism/')
    ExternalLinks.extract(File.read(f, encoding: 'UTF-8', invalid: :replace)).each { |u| pages[u] << f.delete_prefix(out).sub(%r{/index\.html\z}, '/') }
  end
  urls = pages.keys.reject { |u| ExternalLinks::SKIP_HOSTS.include?(URI.parse(u).host) }
  puts "Checking #{urls.size} external links from #{pages.values.flatten.uniq.size} pages..."

  queue = Queue.new
  urls.each { |u| queue << u }
  results = {}
  lock = Mutex.new
  Array.new(12) do
    Thread.new do
      loop do
        u = (queue.pop(true) rescue break)
        r = ExternalLinks.status(u)
        lock.synchronize { results[u] = r }
      end
    end
  end.each(&:join)

  by = results.group_by { |_, r| ExternalLinks.judge(r) }
  dead = (by[:dead] || []).map(&:first).sort
  new_dead = dead - known
  fixed = known - dead
  (by[:uncertain] || []).sort.each { |u, r| puts "warning (#{r}): #{u}" }
  new_dead.each { |u| puts "DEAD (#{results[u]}): #{u}  <- #{pages[u].first(3).join(', ')}" }
  puts "#{results.size} checked, #{dead.size} dead (#{dead.size - new_dead.size} known), #{(by[:uncertain] || []).size} uncertain, #{(by[:ok] || []).size} ok."
  puts "No longer dead, remove from scripts/known_dead_links.txt: #{fixed.join(' ')}" unless fixed.empty?
  exit(new_dead.empty? ? 0 : 1)
end
