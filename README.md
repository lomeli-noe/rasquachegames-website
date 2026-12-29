# rasquachegames.com

The website for **El Guardián del Barrio Bravo**, a Rasquache game.

A static site hosted on GitHub Pages. No build step: edit the HTML or `style.css`, push to `main`, and the live site updates in about a minute.

## Files

- `index.html`: the homepage
- `blog/index.html`: the blog list (newest post first)
- `blog/<post-slug>/index.html`: one folder per post, served at `/blog/<post-slug>/`
- `es/`: the Spanish version, a mirror of the pages above (`es/index.html`, `es/blog/…`). Every page links to its twin with the English/Español button in the nav and `hreflang` tags in the `<head>`.
- `lightbox.js`: click-to-enlarge viewer for screenshots and photos, shared by all pages
- `nav.js`: the ☰ menu button on phones, shared by all pages (desktop shows the full menu)
- `style.css`: colors, fonts and layout (palette matches the game's HUD)
- `assets/img/`: images (title card, screenshots, stills, poster, torn-paper banner, icons)
- `assets/img/logo/`: the Rasquache Games studio logo (SVG): compact version top-left on the homepage, horizontal version in every footer
- `CNAME`: tells GitHub Pages to serve the site at rasquachegames.com. Don't delete it.

## Services

- Trailer: YouTube, embedded with youtube-nocookie.com
- Mailing list: Buttondown (`rasquachegames`)
- Fonts: Google Fonts (Ultra, Rubik)

## Adding a blog post

1. Copy `blog/sf-indie-arcade-expo-2026/` to a new folder, e.g. `blog/steam-page-live/`, and rewrite its `index.html` (title, meta tags, `data-kicker` date, content).
2. In `blog/index.html`, copy the `<article class="post-card">` block to the top of the list and point it at the new folder.
3. Do the same in Spanish: copy the folder into `es/blog/` with the same slug, translate it, and add its card to `es/blog/index.html`. Point each version's EN/ES nav link and `hreflang` tags at the other.
4. Optionally swap the homepage's `#showcase` teaser to feature the newest post (in both `index.html` and `es/index.html`).
