# All files in the 'lib' directory will be loaded
# before nanoc starts compiling.
include Nanoc::Helpers::Blogging
include Nanoc::Helpers::Rendering
include Nanoc::Helpers::Tagging
include Nanoc::Helpers::LinkTo
include Categories
require 'fileutils'
require "html_truncator"
#require 'redcarpet'

def blog_route(item)
  if not item.identifier.match(/\d{4}-\d{2}-\d{2}-/)
    raise "Ill-formed blog date."
  end
  year, name = item.identifier[0..11], item.identifier[12..-1]
  year.gsub('-', '/') + name.chop + '.html'
end

def item_url(item, site=@site.config[:base_url])
  [site,  blog_route(item)].join
end

def item_title(item)
  item.attributes[:title] || "(No title - man, that's odd)"
end

# An article without created_at takes the date from its folder name
# (/blog/2013-01-09-slug/); one without a date in its name gets 1970-01-01.
# Without this the blog helpers and the layouts fail on the whole site.
def fill_missing_dates
  @items.each do |item|
    next unless item[:kind] == 'article' && item[:created_at].nil?
    item[:created_at] = item.identifier.to_s[%r{/(\d{4}-\d{2}-\d{2})-}, 1] || '1970-01-01'
  end
end
