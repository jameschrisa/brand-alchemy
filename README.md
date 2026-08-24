# Alchemy: Seventy Core Ideas

A two-page static site. `index.html` is the reference document, `study.html` is a
flashcard deck built from the same data.

## Pages

| Page | What it does |
| --- | --- |
| `index.html` | Long-form reference. Sticky left index with all 70 entries, live filter, scrollspy, print stylesheet. |
| `study.html` | 70 flip cards. Drag to reorder, bookmark, filter by section, search, shuffle. Order and bookmarks persist in `localStorage`. |

## Structure

```
.
├── index.html
├── study.html
├── 404.html
├── site.webmanifest
├── .nojekyll
└── assets
    ├── css/     base.css (tokens + chrome), doc.css, study.css
    ├── js/      site.js (theme + storage), doc.js, study.js, ideas.js
    ├── data/    ideas.json
    └── favicon/ svg, ico, png set, apple touch icon
```

## Publishing to GitHub Pages

1. Create a repository, for example `alchemy-70`.
2. Copy the contents of this folder into the repository root and push to `main`.
3. In **Settings → Pages**, set **Source** to *Deploy from a branch*, branch `main`, folder `/ (root)`.
4. The site appears at `https://<user>.github.io/<repo>/`.

`.nojekyll` is included so GitHub serves the `assets` directory as-is rather than
running it through Jekyll. All internal links are relative, so the site works from
a project subpath, from a user page at the domain root, and from the local
filesystem without a server.

To preview locally:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Editing the content

`assets/data/ideas.json` is the source of record and `assets/js/ideas.js` is the
same array wrapped for direct `<script>` loading, which is what lets the deck run
from `file://`. If you change one, change the other. The reference document is
pre-rendered, so an edit there means editing `index.html` too.

Each idea carries six fields:

| Field | Purpose |
| --- | --- |
| `title` | The idea, stated as a claim |
| `essence` | One line, the compressed version |
| `meaning` | What it means and where it comes from |
| `practice` | How it is applied |
| `def` | The default move it replaces |
| `alchemy` | The alternative move |

## Design

Warm neutral paper, near-black ink, a single bronze accent, and a dark theme that
inverts the same tokens. Fraunces for display, IBM Plex Sans for body, IBM Plex
Mono for indexes and labels. Fonts load from Google Fonts and fall back to system
serif, sans and mono stacks if that request is blocked.

## Notes

All explanations are original paraphrase written for practitioner use, not
reproductions of the source text. The numbering is an organising device and is not
Rory Sutherland's.
