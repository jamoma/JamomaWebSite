source 'https://rubygems.org'

gem 'nanoc', '~> 4.13'
gem 'RedCloth'
gem 'builder'
gem 'html_truncator'
gem 'webrick' # needed by `nanoc view` / `nanoc live` on Ruby 3

# Gems in the :nanoc group are loaded by Nanoc itself; this adds `nanoc live`.
group :nanoc do
  gem 'nanoc-live'
end

group :test do
  gem 'minitest'
end
