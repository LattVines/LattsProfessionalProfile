# Latts Professional Profile

Jekyll site, built and deployed to GitHub Pages by `.github/workflows/jekyll.yml` on every push to `main`.

## Where to edit things

| What | File |
|---|---|
| Contact Me button URL (Google Form) | `_config.yml` → `contact_form_url` |
| Home page name / title / intro | `index.html` |
| "What I Can Help With" items | `_data/services.yml` |
| Technical page | `technical.md` |
| Gallery items (text, image, order, link, extra images) | `_gallery/*.md` |
| Styles | `assets/css/style.css` |

To add a gallery item, copy one of the files in `_gallery/`, change the front matter, and put its image in `assets/images/gallery/`.
