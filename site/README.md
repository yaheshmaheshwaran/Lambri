# Lambri's website

The pages GitHub Pages serves at <https://yaheshmaheshwaran.github.io/Lambri/>:

| File | Page |
|---|---|
| `index.html` | The home page: features, how to install, questions, download (plain HTML, copied as it is) |
| `assets/site.css`, `assets/site.js` | The look (the app's colours, light and dark, glass) and the Auto · Light · Dark switch, robot reactions and fade-ins |
| `assets/img/` | The robot, the Guide bee, the Drone robot and the voice orb, drawn by the app itself; the app icon; the link preview (`og.png`) |
| `help.md` | Help and common questions |
| `privacy.md` | Made from `docs/PRIVACY.md` when the site is built (don't add it here) |
| `licence.md` | Made from `LICENSE` when the site is built (don't add it here) |
| `_layouts/default.html` | The frame of the Markdown pages: the home page's top bar, theme switch and footer around a glass panel |
| `latest.json` | The update feed: change it only after a new release is published (see `docs/RELEASING.md`) |

The site loads nothing from other sites (no fonts, scripts or trackers); the theme choice stays in the visitor's
browser. Each release, update the download links in `index.html` (`docs/RELEASING.md`, step 9).

The site is published from the **public** repository: `scripts/publish_public.sh` copies it there, and that
repository's `.github/workflows/pages.yml` (kept here as `public/.github/workflows/pages.yml`) builds it on every push
to `main` that changes `site/`, `docs/PRIVACY.md` or `LICENSE`. See `docs/RELEASING.md` → Public repository.
