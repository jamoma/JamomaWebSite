# Jamoma Web Site Modernisation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** The jamoma.org site builds locally with current Nanoc and looks as it does today on Bootstrap 5.3, and a push to `master` by any team member builds it on GitHub and uploads it to Domeneshop.

**Architecture:** Port in three layers, each checked against the live site before the next: (1) Nanoc 3.6.2 to Nanoc 4.13 with Bootstrap 3 untouched; (2) Bootstrap 3.3.6 to 5.3 with before/after screenshots; (3) a GitHub Actions workflow that compiles on pull requests and, on push to `master`, uploads `output/` with rsync over SSH. The site stays static; the server runs nothing.

**Tech Stack:** Ruby 3.2 (`.ruby-version`), Nanoc 4.13 with `nanoc-live` and `nanoc-redcloth`, textile, ERB layouts, Bootstrap 5.3, jQuery + fancyBox 2 (unchanged), GitHub Actions, rsync over SSH to `login.domeneshop.no`.

**Spec:** `docs/superpowers/specs/2026-12-07-site-modernisation-design.md`

## Global Constraints

- Work on branch `modernise-nanoc` (from `master` at `3367a9a`). **Never push, never upload to the server, never change repository secrets or webhooks** without the user saying so in chat.
- No visible design change; URLs must not change (same file paths in `output/` as the live site, incl. `index.php` for the download folders and the blog post paths the live site serves today).
- Bootstrap target is 5.3 (fallback 3.4.1 only if 5.3 cannot match the design, and only after reporting to the user).
- No secrets in the repository. rsync upload runs **without `--delete`**. Pin the server host key in the workflow.
- Keep existing credits (fancyBox licence, nanoc-blog origin) in the README. Textile stays the content format.
- Live host facts: Domeneshop, nginx, `ssh <ftp-user>@login.domeneshop.no` works with the FTP password; ED25519 host fingerprint `SHA256:1YSqqaqO6iMD9yTbZu3OtMinE9Zw4wZ8siApfBYlOnM`.

## Review Focus

Failure modes the spec implies that no feature task would otherwise test (each has a test in the task named):

1. Blog slugs with odd characters (`2008-06-28 -jamoma-05b1` has a space; `2014-03-04-swapping_inlet&outlet_order` has `&`): they must compile to the same path as before, not crash `blog_route` (Task 2).
2. Posts with no `categories`, `author` or `created_at`; categories with spaces: the blog, archive, feed and category pages must still render (Task 2).
3. `pretextile` filter behaviour: the old code returns only its second `gsub` (the `!image!` rewrite); the port must keep exactly that, not "fix" it (Task 2).
4. Non-ASCII text (e.g. "Kıvanç", `©`) must stay UTF-8 in output, and `&#39;`/`&quot;` clean-up (`argh`) must still apply (Task 2).
5. Mixed-content and absolute-URL safety: with a page opened over `https`, no resource may be requested over `http` that the old site did not already request; fancyBox and Prism must keep working with Bootstrap 5 and jQuery (Tasks 3, 4).

---

### Task 1: Branch, toolchain and the checking scripts

**Files:**
- Create: `.ruby-version` (`3.2.2`), `scripts/check_build.rb`, `scripts/compare_live.rb`, `scripts/live_urls.txt`
- Modify: `Gemfile` (replace), delete `Gemfile.lock`, `.gitignore` (add `output/`, `tmp/`, `.bundle/`, `.DS_Store`, `crash.log`)

**Interfaces:**
- Produces: `ruby scripts/check_build.rb` (exit 0 only if `output/` contains every path in `scripts/live_urls.txt` mapped to a file, and every internal `href`/`src` in the home page, a blog post and the archive resolves to a file in `output/`); `ruby scripts/compare_live.rb [--base https://jamoma.org]` prints, per URL in `scripts/live_urls.txt`, `SAME`, `DIFF` (with a unified diff) or `MISSING`, after normalising whitespace and the `<meta name="generator">` line; exit 1 if any `MISSING`.
- `scripts/live_urls.txt`: one site path per line, about 40: `/`, `/blog/`, `/blog/archive/`, `/download/`, `/pd/download/`, `/max/`, `/pd/`, `/cplusplus/`, `/publications/`, `/about/team/`, `/privacy/`, `/404.html`, `/blog/feed.xml`, 15 blog posts spread over 2005 to 2016 including the two odd slugs, three category pages, five pages from `content/deprecated_pages` and `max/tutorials`.

- [ ] **Step 1:** `git switch -c modernise-nanoc` (the working tree has only `.bundle/` untracked).
- [ ] **Step 2:** Write `scripts/check_build.rb` and `scripts/compare_live.rb` to the interfaces above (stdlib only: `net/http`, `open3`, `diff` via `diffy`-free `Open3.capture2('diff', '-u', ...)`). Generate `live_urls.txt` from the archive page `https://jamoma.org/blog/archive/` plus the home page's nav links.
- [ ] **Step 3:** Run `ruby scripts/check_build.rb`. Expected: FAIL (no `output/` yet).
- [ ] **Step 4:** New `Gemfile`: `nanoc ~> 4.13`, `nanoc-live`, `nanoc-redcloth`, `nanoc-external` only if needed, `builder`, `html_truncator`; run `bundle install`; `bundle exec nanoc --version` prints 4.13.x.
- [ ] **Step 5:** Commit ("Toolchain: Ruby 3.2, Nanoc 4 Gemfile, checking scripts").

### Task 2: Port `config.yaml`, `Rules` and `lib/` to Nanoc 4

**Files:**
- Modify: `config.yaml`, `Rules`, `lib/default.rb`, `lib/helpers_.rb`, `lib/DocFilters.rb`, `lib/argh.rb`, `lib/categories.rb`, `lib/fancyImageHelper.rb`, `layouts/post.html` (remove the `puts @item.inspect` debug line), `layouts/category.html`
- Delete: `lib/static.rb` (unused data source; confirm with `grep -n static config.yaml`)
- Create: `test/port_test.rb`

**Interfaces:**
- Consumes: `scripts/check_build.rb`, `scripts/compare_live.rb` (Task 1).
- Produces: `bundle exec nanoc compile` exits 0 and writes the same paths as the live site; helpers `blog_route(item) -> String`, `item_url`, `item_title`, `create_category_pages`, `fancyImage(item, image, thumb, caption, context, effect) -> String`; filters `:pretextile`, `:argh`.

Decisions: keep `identifier_type: legacy` in the `filesystem` data source of `config.yaml` so identifiers stay `/foo/` and the 308-line `Rules` keeps its patterns; keep `route`/`compile` blocks, adding `write`/layout calls only where Nanoc 4 requires. `Nanoc3::` becomes `Nanoc::`; `Nanoc::Memoization` is removed (drop `memoize`); in `preprocess` use `@items.create(content, attributes, identifier)`; use `item.identifier.to_s` wherever an identifier is concatenated; the CSS rules `compile '/css/*/'` with the `:sass` filter become plain copies (the files are plain CSS). The shell-copy side effects at load time in `lib/default.rb` (`copyFancyBox`: `.htaccess`, `preParsedContent/fancyBox`, `modules` to `tutorials/modules`, `prism`) move into a `postprocess do ... end` block in `Rules` using `FileUtils.cp_r`.

- [ ] **Step 1: Write failing tests** in `test/port_test.rb` (minitest, run with `bundle exec ruby test/port_test.rb`): `test_pretextile_keeps_only_image_rewrite` (input `"(1) see !a.png!"` returns the string with `</div><div class="imageZoom">…` and **without** `figurePointer`, as the old filter did); `test_argh_unescapes_quotes` (`"&#39;&quot;"` gives `'"`); `test_blog_route_plain` (the identifier of post `2013-01-06-happy-new-web-site`: expected value is the path the live site serves it at, found with `curl -I` on the archive page links, not a guess); `test_blog_route_with_space_and_ampersand` (the two odd slugs map to the path the live site serves, found with `curl -I`); `test_blog_route_rejects_undated`.
- [ ] **Step 2:** Run it. Expected: FAIL (helpers not loadable under Nanoc 4).
- [ ] **Step 3:** Port `config.yaml`, `lib/` and `Rules` as decided above. Make the tests pass. `blog_route` keeps its signature and returns what the live site serves (adjust only if a test's expectation from the live site says so).
- [ ] **Step 4:** `bundle exec nanoc compile`; fix errors until it exits 0. A post missing `categories`, `author` or `created_at` must not crash: add a fixture post `test/fixtures` is not needed; instead assert in `check_build.rb` that all 141 posts of `content/blog` produce a file, and temporarily compile a copy of one post without those attributes (`test_post_without_optional_attributes` in `port_test.rb`, using `Nanoc::Core` in-memory items or a temp site directory).
- [ ] **Step 5:** `ruby scripts/check_build.rb` passes; `ruby scripts/compare_live.rb` prints no `MISSING`. Inspect every `DIFF`: acceptable differences are the generator version and whitespace; anything else is fixed or listed for the user.
- [ ] **Step 6:** `bundle exec nanoc live` serves `http://127.0.0.1:3000`; open `/`, a post and a category page in the browser tool and confirm they render with the old look.
- [ ] **Step 7:** Commit ("Port to Nanoc 4").

### Task 3: Bootstrap 5.3 with the design unchanged

**Files:**
- Modify: `layouts/head.html`, `layouts/header.html`, `layouts/bootstrap_footer.html`, `layouts/default.html`, `layouts/post.html`, `layouts/category.html`, `layouts/footer.html`, `content/css/lavish.css`, `content/css/styles.css`, content pages that use Bootstrap 3 classes
- Create: `scripts/screenshots.md` (the list of pages and widths and how screenshots were taken; images go in `tmp/screens/`, not committed)

**Interfaces:**
- Consumes: Task 2's building site.
- Produces: pages that use Bootstrap 5.3 CSS/JS (CDN with `integrity`, or vendored under `content/vendor/` if the CDN hash cannot be pinned) and keep jQuery 3.x (loaded in `<head>`) for fancyBox.

- [ ] **Step 1: Baseline.** With the Task 2 build served by `nanoc live`, take full-page screenshots (browser tool) at 1280 px and 390 px of: `/`, `/blog/`, a blog post with images, `/blog/archive/`, `/download/`, `/max/`, a `deprecated_pages` page, `/404.html`, a category page; also open the Documentation dropdown. Save to `tmp/screens/before/`.
- [ ] **Step 2: Audit.** `grep -rEn` the layouts, `content/css/*.css` selectors and `content/**/*.{textile,html}` for Bootstrap 3 constructs and write the hit list into `scripts/screenshots.md`: `data-toggle`, `data-target`, `navbar-inverse`, `navbar-fixed-top`, `navbar-toggle`, `icon-bar`, `navbar-right`, `navbar-header`, `caret`, `glyphicon`, `img-rounded`, `img-responsive`, `pull-left`/`pull-right`, `hidden-xs` and friends, `col-xs-*`, `well`, `panel`, `label`, `btn-default`, `text-capitalize`, `text-lowercase`, `page-header`, `list-inline`, `table-condensed`, `help-block`.
- [ ] **Step 3:** Update layouts: Bootstrap 5.3 `bootstrap.min.css` and `bootstrap.bundle.min.js` (no separate popper); navbar becomes `navbar navbar-expand-md navbar-dark bg-dark fixed-top` with `data-bs-toggle` / `data-bs-target`, `ms-auto` in place of `navbar-right`, dropdown carets from Bootstrap 5; the toggle button uses `navbar-toggler`. Replace each audited class by its Bootstrap 5 equivalent (`img-rounded` to `rounded`, `img-responsive` to `img-fluid`, `pull-right` to `float-end`, `col-xs-*` to `col-*`, `hidden-xs` to `d-none d-sm-block`, and so on); remove the `X-UA-Compatible` meta tag.
- [ ] **Step 4:** Adjust `lavish.css` and `styles.css` so computed look matches `before/`: navbar colour and height, `body` top padding for the fixed navbar, heading sizes and margins, link colours, dropdown menu style, image margins, the footer. Change CSS only where the screenshots differ.
- [ ] **Step 5: Compare.** New screenshots to `tmp/screens/after/` for the same pages and widths. Look at each pair; list remaining visible differences and fix them, or report any left to the user.
- [ ] **Step 6:** Check fancyBox opens an image on a post, Prism highlights a code block on a tutorial page, the dropdowns open on desktop and the toggler opens at 390 px. `read_console_messages` shows no errors; no new `http://` resource requests.
- [ ] **Step 7:** `ruby scripts/check_build.rb` still passes. Commit ("Bootstrap 5.3").

### Task 4: GitHub Actions: build on pull requests, upload on `master`

**Files:**
- Create: `.github/workflows/site.yml`, `scripts/deploy.sh`
- Modify: none

**Interfaces:**
- Consumes: the building site (Tasks 2 and 3), `scripts/check_build.rb`.
- Produces: workflow `site` with jobs `build` (runs on `pull_request` and `push` to `master` and on `workflow_dispatch`) and `deploy` (needs `build`; runs only on push to `master` or `workflow_dispatch` with input `dry_run` default `true`). Repository secrets the user must add: `DEPLOY_SSH_KEY` (private key), `DEPLOY_USER`, `DEPLOY_PATH` (remote web root, e.g. `/home/<user>/www/`). Host key pinned in the workflow as `login.domeneshop.no ssh-ed25519 <key>` (obtain it once with `ssh-keyscan -t ed25519 login.domeneshop.no` and check its fingerprint against the constraint above).

`scripts/deploy.sh` signature: `deploy.sh [--dry-run]`, reads `DEPLOY_USER`, `DEPLOY_PATH` from the environment, runs `rsync -rltz -e "ssh -o UserKnownHostsFile=… " output/ "$DEPLOY_USER@login.domeneshop.no:$DEPLOY_PATH"` with `--itemize-changes`, **no `--delete`**; `--dry-run` adds `-n`. Never prints secrets.

- [ ] **Step 1:** Write the workflow: `actions/checkout`, `ruby/setup-ruby` with `bundler-cache: true`, `bundle exec nanoc compile`, `ruby scripts/check_build.rb`, upload `output/` as an artifact (7 days) so a reviewer can look at the build. Deploy job writes the key to a temp file with mode 600, adds the pinned host key, runs `scripts/deploy.sh`.
- [ ] **Step 2:** Locally run `scripts/deploy.sh --dry-run` with the user's credentials (the user runs it; it lists what would be sent and must show no deletions).
- [ ] **Step 3:** Validate the workflow file with `actionlint` if installed, else read it for secret handling (no `echo` of secrets, `permissions: contents: read`).
- [ ] **Step 4 (user steps, tell the user, do not do them):** on the server run `which rsync; pwd` and note the web root; create a new key pair for the workflow (`ssh-keygen -t ed25519 -f deploy_key -C jamoma-site-deploy`), append the public key to `~/.ssh/authorized_keys` on the server, add the three secrets in the repository settings, then run the workflow once with `dry_run: true`, then once with `false`.
- [ ] **Step 5:** Commit ("Build and deploy with GitHub Actions").

### Task 5: Documentation and cleanup

**Files:**
- Modify: `readme.textile` (replace with `README.md`: install Ruby, `bundle install`, `bundle exec nanoc compile`, `bundle exec nanoc live`, how to write a post (folder `content/blog/YYYY-MM-DD-slug/index.textile` with `title`, `kind: article`, `created_at`, `author`, `categories`), how publishing works, who holds the deploy secrets, the credits from the old readme)
- Create: `CONTRIBUTING.md` only if the README exceeds one screen of workflow text (else skip)

- [ ] **Step 1:** Write `README.md`; check each command in it by running it from a clean `bundle install`.
- [ ] **Step 2:** In the final message to the user list, without doing them, the follow-ups: remove the stale webhooks (Redmine, `jamoma.org/__hook/hook.php`, waffle.io) in repository settings; later steps from the spec ("fancyBox 2", Google Analytics UA code in `layouts/google_analytics.html`, Disqus `http://`, `deprecated_pages` pruning, link check).
- [ ] **Step 3:** Commit ("README for the new workflow"). Stop: ask the user to review the branch locally (`bundle exec nanoc live`) and decide on pushing and merging.
