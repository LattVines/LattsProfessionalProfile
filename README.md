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
Set `image_width` and `image_height` to the image's pixel size. They reserve the image's space while it loads so the page doesn't jump. On a Mac, `sips -g pixelWidth -g pixelHeight <file>` prints them.

To place more images in an item's text, put this on its own line (with blank lines around it) wherever the image should appear:

```
{% include figure.html src="/assets/images/gallery/word-rocket/screen-0.jpg" alt="Description" width=540 height=1200 %}
```

`width`/`height` are the image's pixel size. Add `caption="..."` for a caption under the image.
