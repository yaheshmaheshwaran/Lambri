# Lambri's website

The pages GitHub Pages serves at <https://yaheshmaheshwaran.github.io/Lambri/>:

| File | Page |
|---|---|
| `index.md` | Download and install |
| `help.md` | Help and common questions |
| `privacy.md` | Made from `docs/PRIVACY.md` when the site is built (don't add it here) |
| `licence.md` | Made from `LICENSE` when the site is built (don't add it here) |
| `_layouts/default.html` | The page frame (in place of the theme's): style sheet, footer, no outside scripts |
| `latest.json` | The update feed: change it only after a new release is published (see `docs/RELEASING.md`) |

The site is published from the **public** repository: `scripts/publish_public.sh` copies it there, and that
repository's `.github/workflows/pages.yml` (kept here as `public/.github/workflows/pages.yml`) builds it on every push
to `main` that changes `site/`, `docs/PRIVACY.md` or `LICENSE`. See `docs/RELEASING.md` → Public repository.
