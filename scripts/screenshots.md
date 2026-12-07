# Before/after screenshots

`scripts/screenshots.sh OUT_DIR` compiles nothing: run `bundle exec nanoc compile` first. It serves `output/` on port 3334
and takes screenshots with headless Chrome of the pages in `scripts/screenshot_pages.txt` at 1280 and 390 px
(Chrome headless never goes below about 500 px, so "390" really shows a 500 px layout, clipped).
`scripts/screenshots.sh --compare BEFORE_DIR AFTER_DIR` prints how many pixels differ (8 % fuzz).

Used for the Bootstrap 3 to 5.3 move: baseline in `tmp/screens/before` (Nanoc 4, Bootstrap 3.3.6 + lavish.css), result in `tmp/screens/after`.
All 14 pages differ by under 7 % of pixels, mostly one-pixel shifts of text; side-by-side checks of home, download, C++, publications
and blog pages show the same look.

Bootstrap 3 constructs found and converted: `data-toggle`/`data-target` (`data-bs-*`), navbar markup, `caret`, `panel*` (`card*`, `card-stack` for `panel-group`),
`img-rounded` (`rounded`), `center-block` (`d-block mx-auto`), `col-xs-*` (`col-*`), `col-sm-push/pull` (`order-sm-*`), `list-inline` items (`list-inline-item`),
`page-header`/`.small`-in-headings/`hr`/`code`/`pre`/`blockquote`/alerts/buttons (restyled in `content/css/theme.css`, which replaces `lavish.css`).
