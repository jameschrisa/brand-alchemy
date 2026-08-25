# Alchemy: Seventy Core Ideas

A single self-contained page. Seventy operating ideas from Rory Sutherland's
*Alchemy*, his lectures and his talks, plus a flashcard deck for reviewing them.

## Files

| File | Required | What it is |
| --- | --- | --- |
| `index.html` | yes | The whole site. CSS, JavaScript and favicon are all inlined. |
| `404.html` | optional | Self-contained not-found page. |

There is no `assets` folder, no build step, and no local file for the page to
load. The only network request beyond the page itself is the Google Fonts
stylesheet, and the font stacks fall back to system serif, sans and mono faces
if that request is blocked or offline.

## Deploying

1. Put `index.html` in the repository root and push to `main`.
2. Settings, Pages, deploy from a branch, `main`, folder `/ (root)`.
3. Wait for the build to go green, then hard refresh. GitHub caches
   aggressively, so use a private window if the old version persists.

Nothing else needs to be uploaded. Copying a single file removes the failure
mode that broke the earlier multi-file version, where the HTML deployed but the
stylesheets did not.

## Using the page

Two views share one file, switched from the bar at the top:

**Reference.** All seventy entries with a sticky left index, a live filter over
the index, scrollspy, and a print stylesheet.

**Study deck.** One flip card per idea. Drag by the handle to reorder, or focus
a handle and use the left and right arrow keys. Bookmark with the flag, then
filter to bookmarked only. Search covers every field. Shuffle and reset order
are in the control bar.

Order, bookmarks and the light or dark theme persist in `localStorage`. If
storage is blocked, the page falls back to memory for the session and says so.

Deep links work: `#study` opens the deck, `#idea-42` opens the reference at that
entry, `#reference` opens the top of the document.

## Editing

The reference document is the single source of content. The deck is built at
load time by reading the `.idea` articles out of the page, so an edit to an
entry updates both views. Each entry carries `data-n`, `data-roman`,
`data-section` and `data-section-id`, plus these elements:

| Element | Field |
| --- | --- |
| `.idea-title` | The idea, stated as a claim |
| `.idea-essence` | One line, the compressed version |
| first `.idea-block p` | What it means |
| second `.idea-block p` | How it is used |
| `.move-default p` | The default move it replaces |
| `.move-alchemy p` | The alternative move |

## Design

Warm neutral paper, near-black ink, one bronze accent, and a dark theme that
inverts the same custom properties. Fraunces for display, IBM Plex Sans for
body, IBM Plex Mono for the index and labels.

## Note

All explanations are original paraphrase written for practitioner use, not
reproductions of the source text. The numbering is an organising device and is
not Rory Sutherland's.
