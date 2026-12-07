# Jamoma web site

The sources of [jamoma.org](https://jamoma.org), built with [Nanoc](https://nanoc.app/) 4, Bootstrap 5.3 and textile.
A push to the `master` branch builds the site on GitHub and publishes it to the web host.

## Preview the site on your own computer

You need Ruby 3.2 (see `.ruby-version`; with [rbenv](https://github.com/rbenv/rbenv): `rbenv install 3.2.2`).

```bash
bundle install
bundle exec nanoc live
```

Open <http://127.0.0.1:3000/>. `nanoc live` recompiles when you save a file in `content/`, `layouts/` or `lib/`, so a new post can be
checked in the browser before anything is pushed. Stop it with Ctrl-C. To only build: `bundle exec nanoc compile` (the site goes to `output/`).

Before you push, run the checks that GitHub will run:

```bash
bundle exec ruby -e 'Dir["test/*_test.rb"].each { |f| require File.expand_path(f) }'
bundle exec nanoc compile
ruby scripts/check_build.rb
```

## Write a blog post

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

## How publishing works

`.github/workflows/site.yml` runs on every pull request and every push to `master`: the tests, `nanoc compile` and `scripts/check_build.rb`.
A push to `master` then uploads `output/` to Domeneshop with `scripts/deploy.sh` (rsync over SSH to `login.domeneshop.no`). The upload never deletes
anything on the server, and the server's SSH host key is pinned in `scripts/known_hosts`. No Ruby or Nanoc is needed on the server.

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
| `preParsedContent/` | module documentation, fancyBox and Prism, copied unchanged into `output/` |
| `scripts/`, `test/` | checks, deploy script, screenshot comparison (`scripts/screenshots.md`), tests |

## Credits

- [Nanoc](https://nanoc.app/), by Denis Defreyne.
- The blog part is based on [nanoc-blog](https://github.com/vipulnsward/nanoc-blog) by vipulnsward.
- [Bootstrap](https://getbootstrap.com/) 5.3 and [jQuery](https://jquery.com/) 3.7, loaded from a CDN.
- [fancyBox](https://github.com/fancyapps/fancyBox) 2 shows the zoomable images. It is licensed under Creative Commons Attribution-NonCommercial 3.0:
  free for personal and non-profit sites; commercial use needs the author's permission.
- [Prism](https://prismjs.com/) highlights code.
- The colours were derived with lavishbootstrap.com (see `content/css/styles.css`).
