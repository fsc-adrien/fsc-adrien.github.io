# Thien & Tram — online wedding invitation

- `index.html` — the live invitation (formerly `cloned2.html`); its files are in `cloned2_files/`, `assets/` and `stage.css`.
  Content, photos and music come from `../wedding-invitation/config.js` and `../wedding-invitation/assets/`, so keep both folders side by side.
  Note: the `config.js` at the repo root is a different, older config. Do not point this page at it.
- `index-backup.html` — the previous `index.html`. Everything below describes that older page (`style.css`, `script.js`).

Open `index-backup.html` in a browser (or upload the whole folder to any static host).

## Edit
- `index-backup.html` → replace the two "To be announced" lines (Time, Venue) in the `<dl class="info">` block.
- `script.js`  → `WEDDING` is the countdown target (default: 2026-12-27 00:00, UTC+7).
- `style.css`  → animation timing: `.ready .card` (card slide), `.ready .btn` (button pulse), `sway`/`bow` keyframes.

## Layers (assets/)
back → card (+ button) → front → bow → 4 flower corners. All transparent PNG, same 1060×1484 coordinate system.
