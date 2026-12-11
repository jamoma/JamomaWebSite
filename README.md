# Jamoma web site

The sources of [jamoma.org](https://jamoma.org), built with [Nanoc](https://nanoc.app/) 4, Bootstrap 5.3 and textile.
A push to the `master` branch builds the site on GitHub and publishes it to the web host.

## Preview the site on your own computer

You need Ruby 4.0 (the exact version is in `.ruby-version`, which the GitHub workflows read too; with [rbenv](https://github.com/rbenv/rbenv): `rbenv install 4.0.10`).

```bash
bundle install
bundle exec nanoc live
```

Open <http://127.0.0.1:3000/>. `nanoc live` recompiles when you save a file in `content/`, `layouts/` or `lib/`, so a new post can be
checked in the browser before anything is pushed. Stop it with Ctrl-C. To only build: `bundle exec nanoc compile` (the site goes to `output/`).
The old, offline tutorials (`content/deprecated_pages/tutorials/`, `preParsedContent/modules`) are not built unless you ask: `SITE_DEPRECATED=1 bundle exec nanoc live`.

Before you push, run the checks that GitHub will run:

```bash
bundle exec ruby -e 'Dir["test/*_test.rb"].each { |f| require File.expand_path(f) }'
bundle exec nanoc compile
ruby scripts/check_build.rb
```

## Write a blog post

The quickest start is the script, which asks for the title, author, location and categories and makes the folder and the front matter:

```
ruby scripts/new_post.rb                        # asks for everything; press Return to accept a [default]
ruby scripts/new_post.rb "Jamoma 0.6 is out"    # asks for the rest
ruby scripts/new_post.rb "Title" --categories release,download --yes   # no questions (see --help)
```

It suggests the categories used before and spells a category like the existing one (`osc` becomes `OSC`). It only creates the file; nothing is committed or published.
By hand it is this:

Make a folder `content/blog/YYYY-MM-DD-short-title/` with a file `index.textile` (or `index.html`), and put the post's images in `images/` inside it:

```
---
title: Happy New Website!
h1: Happy New Website!
kind: article
menu: blog
created_at: 2016-04-07
location: Bergen, Norway
author: Trond Lossius
categories:
- website
---

<%= fancyImage @item, "images/new-website.png", "images/new-website.png", "Caption", "website" %>

p(lead). The first paragraph.

More text in [textile](https://textile-lang.com/).
```

`kind: article` is what puts it on the news page, in the archive and in the feed. `categories` is optional (each one gets a page under `/categories/`);
a post without `created_at` takes the date from its folder name. Run `bundle exec nanoc live` and open `/blog/` to see it.

Link previews (Open Graph and Twitter card tags) are made automatically: the title, the first paragraph and the first picture of the page.
To override them, add `description:` (put it in quotes if it contains a colon) and/or `image:` (for example `/images/something.png`, hosted on jamoma.org) to the header of the page. The picture's alt text is the `alt` of the picture in the page (the caption of a `fancyImage`), else the page title; `image_alt:` sets it.

## How publishing works

`.github/workflows/site.yml` runs on every pull request and every push to `master`: the tests, `nanoc compile` and `scripts/check_build.rb`.
A push to `master` then uploads `output/` to Domeneshop with `scripts/deploy.sh` (rsync over SSH to `login.domeneshop.no`). The upload never deletes
anything on the server, and the server's SSH host key is pinned in `scripts/known_hosts`. No Ruby or Nanoc is needed on the server.

`.github/workflows/links.yml` checks every external link of the built site once a week (Monday) and on demand (Actions, links, Run workflow); it never runs on pull requests, so a site that is down cannot block a publish.
A link that answers 404/410 or no longer resolves fails the run, unless it is listed in `scripts/known_dead_links.txt` (links nobody has found a replacement for; the run says which ones have come back).
Answers like 403 or 429 are only listed as warnings, since many sites refuse scripts. Run it locally with `bundle exec nanoc compile && bundle exec ruby scripts/check_external_links.rb`.

Write links with `https://`. A test fails on an `http://` link unless it is in `scripts/known_dead_links.txt` or `scripts/http_links.txt` (sites without https, and dead links left as written).

`/sitemap.xml` (for search engines, linked from `robots.txt`) is built from every published page; pages that `content/.htaccess` takes offline or redirects are left out (`lib/sitemap.rb`). Dependabot (`.github/dependabot.yml`) opens a pull request once a month when a GitHub Action or a gem has a new version; the Ruby version itself (`.ruby-version`) is updated by hand.

The workflow needs three repository secrets (Settings, Secrets and variables, Actions), set once by someone with admin rights:

| Secret | What |
|---|---|
| `DEPLOY_SSH_KEY` | a private SSH key made for this purpose (`ssh-keygen -t ed25519 -f deploy_key`); put the public half in `~/.ssh/authorized_keys` on the server |
| `DEPLOY_USER` | the Domeneshop FTP/SSH user name |
| `DEPLOY_PATH` | the web root on the server, relative to the home folder |

Try it first with the manual run (Actions, site, Run workflow, "dry run" ticked): it lists what would be sent and uploads nothing.
`DEPLOY_USER=... DEPLOY_PATH=... scripts/deploy.sh --dry-run` does the same from your own computer.

## Layout of the repository

| Folder | What |
|---|---|
| `content/` | pages and posts (textile, html), images, `css/theme.css` (colours and sizes for Bootstrap 5) and `css/styles.css` (site rules) |
| `layouts/` | page templates (`default`, `post`, `category`) and the parts (`head`, `header`, `footer`, ...) |
| `lib/` | Nanoc helpers and filters (blog and category pages, `fancyImage`, the `pretextile` filter) |
| `Rules` | which items are compiled how and where they are written |
| `preParsedContent/` | module documentation and Prism, copied unchanged into `output/` |
| `archive/` | kept for reference, not part of the build: the support files of the old `/tutorials/` pages (`archive/old-tutorials-assets/`) |
| `scripts/`, `test/` | checks, deploy script, screenshot comparison (`scripts/screenshots.md`), tests |

## Credits

- [Nanoc](https://nanoc.app/), by Denis Defreyne.
- The blog part is based on [nanoc-blog](https://github.com/vipulnsward/nanoc-blog) by vipulnsward.
- [Bootstrap](https://getbootstrap.com/) 5.3 and [GLightbox](https://github.com/biati-digital/glightbox) 3.3 (MIT), loaded from a CDN.
- [Prism](https://prismjs.com/) highlights code.
- The colours were derived with lavishbootstrap.com (see `content/css/styles.css`).
