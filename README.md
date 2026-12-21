# stephendodd.ie

Static rebuild of Stephen Dodd's portfolio site (previously on Squarespace). Plain HTML/CSS/JS, no build step, so any static host can serve it (it's set up for Cloudflare Pages).

## Layout

- `index.html`: About (home)
- `portfolio.html` (and `portfolio/index.html`): portfolio grid
- `portfolio/<slug>.html`: one page per show. The URLs match the old site, e.g. `/portfolio/volcano`
- `contact.html`
- `404.html`
- `sitemap.xml`, `robots.txt`: for search engines (add new shows to the sitemap)
- `_headers`: browser caching rules; `_redirects`: old addresses that moved
- `images/<slug>/NN.webp`: full-size gallery images (shown in the lightbox), max 2500px
- `images/<slug>/NN-sm.webp`: grid thumbnails (about 1000px)
- `images/covers/<slug>-sm.webp`: portfolio grid covers, with a `.jpg` copy used for social-media link previews
- `assets/css/site.css`, `assets/js/site.js`, `assets/fonts/` (IBM Plex Sans and Oswald, both under the SIL Open Font License)

## Updating

**Adding a show:**
1. Copy an existing `portfolio/<slug>.html`.
2. Change the title, credits and image list.
3. Add the images under `images/<new-slug>/` as WebP, plus a JPG copy of the cover.
4. Add a card to the top of `portfolio.html` and `portfolio/index.html`.
5. Fix the previous/next links on the neighbouring pages.
6. Give the page its own `<title>`, `description` and `og:` tags, and add its address to `sitemap.xml`.

**Changing site.css or site.js:** bump the `?v=` number in every page's tag, because browsers cache those files for a year.

The main address is `https://www.stephendodd.ie`; a Cloudflare redirect rule sends `stephendodd.ie` there.

**Home page credits:** edit the paragraphs in `index.html`.

Pushing to `main` deploys automatically once the host is connected.
