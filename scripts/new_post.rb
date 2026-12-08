#!/usr/bin/env ruby
# frozen_string_literal: true

# Sets up a new blog post: makes content/blog/YYYY-MM-DD-title/index.textile with the front matter filled in.
#
#   ruby scripts/new_post.rb                       asks for everything
#   ruby scripts/new_post.rb "Jamoma 0.6 is out"   asks for the rest (press Return to accept the [default])
#   ruby scripts/new_post.rb "Title" --categories release,download --location "Bergen, Norway" --yes
#
# Options: --date YYYY-MM-DD (default today), --author, --location, --categories a,b,c, --description TEXT,
#          --yes (do not ask, use defaults for what is not given), --root DIR (the site, default: this repository).
# Defaults: author = git config user.name, location = the latest post's. Nothing is committed or published.
Encoding.default_external = Encoding::UTF_8
require 'date'
require 'fileutils'
require 'json'
require 'optparse'

module NewPost
  # Folder-name form of a title: ASCII, lower case, words joined by hyphens.
  def self.slugify(title)
    plain = title.to_s.gsub('æ', 'ae').gsub('Æ', 'AE').tr('øØ', 'oO').unicode_normalize(:nfd).gsub(/\p{Mn}/, '')
    slug = plain.downcase.gsub(/[^a-z0-9]+/, '-').gsub(/\A-+|-+\z/, '')
    slug.empty? ? 'post' : slug
  end

  # A YAML scalar: plain when that is safe, else double quoted (JSON strings are valid YAML).
  def self.scalar(value)
    value.to_s =~ /\A[A-Za-z0-9][^:#"'\[\]{}&*!|>%@`]*\z/ && value.to_s !~ /\s\z/ ? value.to_s : JSON.generate(value.to_s)
  end

  # The text of the new post: front matter and a short body.
  def self.render(title:, date:, author:, location:, categories:, description:)
    lines = ['---', "title: #{scalar(title)}", "h1: #{scalar(title)}", 'kind: article', 'menu: blog', "created_at: #{date.strftime('%Y-%m-%d')}"]
    lines << "location: #{scalar(location)}" unless location.to_s.strip.empty?
    lines << "author: #{scalar(author)}" unless author.to_s.strip.empty?
    lines << "description: #{scalar(description)}" unless description.to_s.strip.empty?
    unless categories.empty?
      lines << 'categories:'
      categories.each { |c| lines << "- #{scalar(c)}" }
    end
    lines << '---'
    "#{lines.join("\n")}\n\np(lead). The first paragraph. It is also the text of the link preview.\n\nThe rest of the post, in [textile](https://textile-lang.com/).\n"
  end

  # The folders of existing posts, oldest first.
  def self.post_files(root)
    Dir.glob(File.join(root, 'content', 'blog', '20*', 'index.*')).sort
  end

  def self.header(file)
    text = File.read(file, encoding: 'UTF-8')
    text[/\A---\s*\n(.*?)\n---/m, 1].to_s
  end

  # Categories used by existing posts, most used first.
  def self.existing_categories(root)
    counts = Hash.new(0)
    post_files(root).each do |f|
      header(f)[/^categories:\s*\n((?:\s*-\s.*\n?)+)/, 1].to_s.scan(/^\s*-\s+(.+?)\s*$/) { |(c)| counts[c.delete_prefix('"').delete_suffix('"')] += 1 }
    end
    counts.sort_by { |c, n| [-n, c.downcase] }.map(&:first)
  end

  # Names given by the user, spelt like an existing category when one matches apart from the case.
  def self.canonical_categories(names, existing)
    names.map { |n| existing.find { |e| e.casecmp?(n) } || n }.uniq
  end

  # Author and location to suggest: the git user, and the latest post's place.
  def self.defaults(root)
    latest = post_files(root).last
    git = `git config user.name 2>/dev/null`.strip
    {
      author: git.empty? ? latest && header(latest)[/^author:\s*(.+)$/, 1].to_s.strip : git,
      location: latest ? header(latest)[/^location:\s*(.+)$/, 1].to_s.strip : ''
    }
  end

  # Creates the post and returns the path of the file.
  def self.create(root:, title:, date:, **fields)
    dir = File.join(root, 'content', 'blog', "#{date.strftime('%Y-%m-%d')}-#{slugify(title)}")
    raise "#{dir.sub(root + '/', '')} already exists" if File.exist?(dir)
    FileUtils.mkdir_p(dir)
    file = File.join(dir, 'index.textile')
    File.write(file, render(title: title, date: date, **fields))
    file
  end
end

if $PROGRAM_NAME == __FILE__
  opts = { root: File.expand_path('..', __dir__), date: Date.today.to_s, yes: false }
  parser = OptionParser.new do |o|
    o.banner = 'Usage: ruby scripts/new_post.rb ["Title"] [options]'
    o.on('--date DATE', 'YYYY-MM-DD, default today') { |v| opts[:date] = v }
    o.on('--author NAME') { |v| opts[:author] = v }
    o.on('--location PLACE') { |v| opts[:location] = v }
    o.on('--categories LIST', 'comma separated') { |v| opts[:categories] = v }
    o.on('--description TEXT', 'text of the link preview, instead of the first paragraph') { |v| opts[:description] = v }
    o.on('--yes', 'do not ask; use the defaults for what is not given') { opts[:yes] = true }
    o.on('--root DIR', 'the site (default: this repository)') { |v| opts[:root] = v }
  end
  parser.parse!
  root = opts[:root]
  interactive = $stdin.tty? && !opts[:yes]

  ask = lambda do |label, default = nil, hint = nil|
    next default unless interactive
    puts hint if hint
    print default.to_s.empty? ? "#{label}: " : "#{label} [#{default}]: "
    answer = $stdin.gets.to_s.strip
    answer.empty? ? default : answer
  end

  title = ARGV.join(' ').strip
  title = ask.call('Title').to_s.strip if title.empty?
  abort 'A title is needed: ruby scripts/new_post.rb "Title of the post"' if title.empty?

  begin
    date = Date.strptime(opts[:date], '%Y-%m-%d')
  rescue ArgumentError
    abort "Not a valid date: #{opts[:date]} (use YYYY-MM-DD)"
  end

  defaults = NewPost.defaults(root)
  author = opts[:author] || ask.call('Author', defaults[:author])
  location = opts[:location] || ask.call('Location', defaults[:location])
  existing = NewPost.existing_categories(root)
  cats_text = opts[:categories] || ask.call('Categories (comma separated, may be empty)', nil, "Used before: #{existing.first(12).join(', ')}")
  categories = NewPost.canonical_categories(cats_text.to_s.split(',').map(&:strip).reject(&:empty?), existing)
  description = opts[:description] || ask.call('Description for link previews (empty = the first paragraph)')

  begin
    file = NewPost.create(root: root, title: title, date: date, author: author, location: location, categories: categories, description: description)
  rescue RuntimeError => e
    abort e.message
  end
  new_cats = categories - existing
  puts "Made #{file.sub(root + '/', '')}"
  puts "New categories (each gets a page of its own): #{new_cats.join(', ')}" unless new_cats.empty?
  puts "Put the pictures in #{File.dirname(file).sub(root + '/', '')}/images/ and show them with <%= fancyImage @item, \"images/name.png\", \"images/name.png\", \"Caption\" %>."
  puts 'Preview: bundle exec nanoc live   (then open /blog/). Publish: commit and push to master.'
end
