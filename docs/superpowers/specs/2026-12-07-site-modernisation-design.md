# Jamoma web site modernisation: design

Date: 2026-12-07. Status: draft for approval. Nothing has been changed in the site yet.

## Intent

The site (jamoma.org, Nanoc, textile content, Bootstrap 3.3.6 from a CDN) can no longer be built: it needs Nanoc 3.6.2 and 2016 gems, and the current machine has Nanoc 4.13.5 on Ruby 3.2.2. The site was last published by hand in 2022.

Goals:
1. Build with current Nanoc and current Ruby gems; `nanoc compile` and `nanoc view` work locally, so anyone can preview a new blog post before pushing.
2. Move to the latest Bootstrap (5.3) with **no visible change of design**.
3. Any team member publishes by committing and pushing to `master`: GitHub builds the site and uploads it to the Domeneshop web host. No Ruby or Nanoc on the server.
4. Sensible cleanups found on the way (see "Later", each one a separate, small step).

Non-goals: redesign, new content, moving the host, changing URLs, migrating textile to Markdown.

Anti-goals (a failure even if it builds): changed URLs or lost pages, a changed look, a build that only works on one person's machine, secrets in the repository, files on the server deleted by accident.

## Findings that shape the design

- Live host: Domeneshop AS (Norway), nginx, static files (194.63.249.212). Not GitHub Pages. The webhook to `jamoma.org/__hook/hook.php` is a leftover from an earlier host; nothing like it exists on the server. Redmine and waffle.io webhooks are also stale.
- The code uses the Nanoc 3 API (`Nanoc3::Filter`, helpers, `Rules` with `preprocess`/`create_category_pages`); about 280 lines in `lib/` and a 308-line `Rules`.
- Output is about 620 MB (860 content files incl. downloads and `deprecated_pages`); some download folders are routed to `index.php`.
- Layouts load Bootstrap 3.3.6 CSS/JS from a CDN plus the site's own `styles.css` and `lavish.css`, fancyBox 2, Prism, Disqus and Google Analytics.
- Confirmed by the user (2026-12-07): `ssh <ftp-user>@login.domeneshop.no` logs in with the FTP password and no SMS code (the SMS step is the control-panel login only). So the deploy can use `rsync` over SSH. Domeneshop's FAQ: shell on Web Standard or larger, shared server without root, `login.domeneshop.no` accepts ED25519 keys (`sftp.domeneshop.no` is SFTP/SCP only and does not). Still to check on the server: that `rsync` exists, the web root path, and how a public key is registered for the account (normally `~/.ssh/authorized_keys`).

## Approaches considered

Order of work:
- **A. Nanoc first with Bootstrap 3 unchanged, then Bootstrap** (chosen). Output of step 1 can be compared with the live site, so Bootstrap changes are checked against a known-good baseline.
- B. Both at once: faster on paper, but any difference could be either change. Rejected.
- C. Stay on Bootstrap 3.4.1: least risk, but not "latest". Kept as the fallback if 5.3 cannot match the design.

Publishing:
- **GitHub Actions build + upload on push to `master`** (chosen; the team requirement). rsync over SSH to `login.domeneshop.no` (confirmed possible; sends only changes, and runs without `--delete` at first so nothing unmanaged is removed). A dedicated SSH key, used only by the workflow, goes in a repository secret; the host key is pinned in the workflow. A pull request runs the same build without uploading.
- Local build + manual upload: works only for one person. Rejected.
- Server-side build: needs Ruby/Nanoc on the host and shell access. Rejected.

## Design

1. **Nanoc port** (branch off `master`). New `Gemfile` (Nanoc 4.x, current gems for textile, `adsf`/`nanoc live` preview, html truncation, builder), rewritten `Rules` (`Rules` stays one file), `lib/` updated to the Nanoc 4 API (`Nanoc::Filter`, `Nanoc::Helpers`), `.ruby-version`, `config.yaml` for Nanoc 4 (`data_sources` etc.). Output compared with the live site: same URL set, same HTML apart from known, listed differences.
2. **Bootstrap 5.3**: markup of `head`, `header`, `footer` and `bootstrap_footer` layouts and the site's CSS overrides updated; the CDN reference stays (with an integrity hash) or the files are vendored (builder's call). Before/after screenshots of home, blog index, a blog post, a download page, a doc page and the 404 page, at desktop and phone width, are compared; any visible difference is fixed or reported.
3. **CI**: `.github/workflows` file: on pull request, `bundle exec nanoc compile` (+ a link/URL sanity check); on push to `master`, the same, then upload. Host, user and key are repository secrets; nothing is stored in the repository. The first live upload only happens after the user has seen the build output and approved it.
4. **Docs**: README rewritten (install, `nanoc live`, writing a post, how publishing works, how to add a team member); `readme.textile` is replaced. Old webhooks removed on request (needs the user's admin rights).

## Later, as separate small steps

fancyBox 2 to a maintained lightbox; Google Analytics (Universal Analytics is shut down) and Disqus review; `http://` links; `deprecated_pages` pruning; link checker in CI.

## Constraints and calls left to the builder

- Never push or change the live server without the user's say-so; work on a branch.
- Every new source file carries no licence header requirement here, but keep existing credits (fancyBox licence, nanoc-blog origin) in the README.
- Left to the builder: exact gem versions, whether to vendor Bootstrap, the sanity-check tool, how screenshots are taken.
- Open for the user: add the deploy public key on the server and the private key and host details as GitHub secrets (I will not handle passwords or private keys).
