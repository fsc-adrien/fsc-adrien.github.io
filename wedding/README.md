# Thien & Tram — online wedding invitation

- `index.html` — the live invitation (formerly `cloned2.html`); its files are in `invitation-assets/`, `assets/` and `stage.css`.
  Content is edited in `config.js`; photos and music are in `assets/images/` and `assets/music/`.
  This folder is self-contained: it has its own copies and does not read anything from `../wedding-invitation/`,
  so a change there (names, times, RSVP endpoint, photos) must be repeated here.
  Note: the `config.js` at the repo root is a different, older config. Do not point this page at it.
- `index-backup.html` — the previous `index.html`. Everything below describes that older page (`style.css`, `script.js`).

Open `index-backup.html` in a browser (or upload the whole folder to any static host).

## Edit
- `index-backup.html` → replace the two "To be announced" lines (Time, Venue) in the `<dl class="info">` block.
- `script.js`  → `WEDDING` is the countdown target (default: 2026-12-27 00:00, UTC+7).
- `style.css`  → animation timing: `.ready .card` (card slide), `.ready .btn` (button pulse), `sway`/`bow` keyframes.

## Layers (assets/)
back → card (+ button) → front → bow → 4 flower corners. All transparent PNG, same 1060×1484 coordinate system.
