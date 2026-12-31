# Articles: the details

How the site is built. The short version is in the [README](README.md). The built site lives in `docs/`. It uses plain HTML, CSS and JS,
and every link is relative.

## Rebuild

```
node build.mjs
```

Needs Node 18 or newer. There are no dependencies and nothing to install.

Eleven older articles are read from folders next to this one. Four of them:

| Folder | Read from it |
| --- | --- |
| `../css-3d-lab-ledger-article/` | `article.md`, the three PNGs, `linkedin-post.txt`, `facebook-post.txt`, `x-post.txt`, and alt text, captions and notes from `css-3d-lab-ledger-article.html` |
| `../jarvis-article/` | `article.md`, the three PNGs, `linkedin-post.txt`, and alt text, captions and notes from `five-days-jarvis.html` |
| `../selfawarewriting-article/` | `article.md`, the three PNGs, alt text, captions and notes from `self-aware-writing-article.html`, and the fonts in `src/` |
| `../css-3d-lab-article/` | `article.md`, the three PNGs, `linkedin-post.txt`, `facebook-post.txt`, `x-post.txt`, and alt text, captions and notes from `css-3d-lab-article.html` |

The other seven are `../<slug>-article/`. The source folders are only read, never changed. `docs/` is deleted and written fresh on every
build, so edit `build.mjs` and `src/`, not `docs/`.

Newer stories live in this repository, under `articles/<slug>/` (the same package:
`article.md`, a source page with alt text and captions, and both covers). The first was
`articles/css-3d-lab-reddit/`; its covers are drawn in `cover/cover.html` and rendered with
`node articles/css-3d-lab-reddit/cover/render.mjs` (needs Edge or Chrome; it
draws the old background, see its `cover/README.md`). An older dated version of a story lives in `articles/<slug>/editions/<date>/`.

**Building without the Desktop folders.** An article whose source folder is not on this machine is
carried over: its committed `docs/<slug>/` is kept, and the home page, sitemap and lists read
its title, cover and read time back from that page. The build names every carried article. Only its
header links and "More build stories" block are redrawn, so a new article shows up under every story, carried or not.

**More build stories** is a sideways row of cards (thumbnail, kicker, title) under each article.
`thumbs.mjs` makes a 600 × 300 WebP of each cover (about 15 KB, against about 600 KB for the cover)
with headless Edge or Chrome, keeps it in `src/thumbs/` named after the cover's hash, and only makes
it again when the cover changes. With no browser, the cards use the full covers and the build says so.

**Drafts.** `draft: true` on an article builds its page at its normal URL but marks it `noindex`,
leaves it out of the home page, the sitemap and the other stories' lists, and doesn't count its
visits. Delete the line to publish it.

**Game cards.** A `[game <id>]` block in `article.md` becomes a card with the game on a phone:

```
[game chime-tour]
name | Chime Rush 40
kind | Slot · 40 lines
about | A bell slot with 40 lines.
pictures | Pictures of 1.0.12, taken 31 December.
code | https://github.com/Evirtual/chime-rush-40
url | https://chimerush40.edgarasneverdauskas.com/
color | #e0a526
screen | chime-1.jpg | Set your bet and press Start.
```

The id, `name`, `url` and at least one `screen` are required, and each `screen` file must be in the
story's `screens/` folder, or the build stops. `pictures` is optional. It shows under the card text and
says which version the pictures show, because the game may have moved on since. Change it whenever you
change the pictures. Copying a story keeps only the game's name, kind and link.

**Line endings.** No word should stand alone on the last line of a paragraph:

- The build keeps the last two words of each paragraph and list item together (`<span class="nw">`), on the home page and on each story's `docs/<slug>/index.html`. It leaves out web addresses, pairs longer than 28 characters and the home page header's small top line.
- `src/site.css` does the rest: `text-wrap: pretty` for running text, `text-wrap: balance` for headings and kickers. A browser without these wraps lines the usual way.

To rebuild the hub and synchronize the matching single-article page into every project's public
assets, run:

```
node build.mjs --sync-projects
```

That writes `/article/` into CSS 3D Lab's `public/`, Self-Aware Writing's `public/`, and
J.A.R.V.I.S.'s `src/client/public/`. Their normal production builds then publish the pages with the
projects. The ledger story has no project copy: a project can only host one `/article/`, and
CSS 3D Lab's is the first story. It lives here only. The central article URL stays canonical; each project copy uses its own `/article/` URL
for social previews and sends cross-article links back to this hub.

- `build.mjs`: the article list (slug, external links and project link), colour tokens, the Markdown converter and the page templates. It stops with an error if any text colour pair drops below 4.5:1 contrast, if an image has no alt text, or if alt text goes over Medium's 500-character limit.
- `src/site.css`: the shared components and each article's type and shape. The build puts the fonts and colour tokens in front of it.
- `src/site.js`: the theme switch and the copy buttons.

### Source notes

- **Share links.** Any `[article link]` placeholder in a source share-post file is replaced with the article's public self-hosted URL during the build.
- **J.A.R.V.I.S. captions.** Its copy page has working labels where captions would go ("Upload it here…"), so `build.mjs` supplies reader captions for its three images. All alt texts are copied word for word from the source pages.

## Preview locally

```
node serve.mjs
```

Then open http://localhost:4173/. `npx serve docs` works too.

Opening `docs/index.html` straight from disk shows the home page, but the article links point at
folders (`jarvis/`), and a browser won't open those as pages from disk. Use a local server.

## Publish on GitHub Pages

1. Create a GitHub repository and push this folder to it (`git remote add origin …`, then `git push -u origin main`).
2. On GitHub, go to **Settings → Pages → Build and deployment**. Set **Source** to *Deploy from a branch*, then set **Branch** to `main` and the folder to `/docs`. Save.
3. Configure the custom domain as `articles.edgarasneverdauskas.com`. The build writes `docs/CNAME`, absolute canonical/social URLs, `sitemap.xml`, and `robots.txt` automatically.

## Notes

- **Fonts.** DM Sans and EB Garamond are self-hosted in `docs/assets/fonts/`, copied from the Self-Aware Writing sources. The J.A.R.V.I.S. page loads Chakra Petch, IBM Plex Mono and IBM Plex Serif from Google Fonts, the same way its copy page does, because no local copies exist. The only other outside request is GoatCounter's visit counter.
- **Theme.** The site follows the system theme by default. The Auto / Light / Dark switch is saved in `localStorage` under `articles-theme`. An inline script in `<head>` applies the saved theme before first paint. If the browser blocks storage, the switch still works for that page and says so.
- **Copying.** The page says "Copied" only after the clipboard accepts the text. When the browser refuses, the page selects the text and asks you to press Ctrl+C (⌘C on a Mac). Rich copy puts `text/html` and `text/plain` on the clipboard together. Where rich text isn't supported, it copies plain text and says so.
- `articles/<slug>/screens/` holds the pictures the game cards step through. Git ignores the folder; the build copies it into `docs/`.
