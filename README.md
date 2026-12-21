# Lang GUI Hub — public landing/docs/status site

A Material Design 3-oriented static website for the Home Assistant companion product. It carries
documentation, future verified download listings, and honest status reporting. It deliberately does
not host, imitate, or embed the installed application runtime.

## Current scope

- Static HTML, CSS, and JavaScript only.
- Locally bundled assets; no CDN, analytics, remote fonts, or tracking.
- Accessible browser-style tab navigation with keyboard support and hash routing.
- Responsive layout down to narrow phone widths.
- Clear boundary copy stating this is documentation/download/status only.
- Empty-state downloads section so no unverified installer link can be presented.

## Run locally

Open `index.html` in a modern browser, or serve the folder statically:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Files

- [index.html](index.html) — page structure and content.
- [styles.css](styles.css) — Material Design 3-oriented tokens and responsive styling.
- [app.js](app.js) — accessible tab navigation and indicator behavior.
- [assets/favicon.svg](assets/favicon.svg) — bundled icon.

## Next steps

See [ROADMAP.md](ROADMAP.md). Publishing is intentionally not part of this scaffold task.

## Dim Sum condition

The dim sum code (the dim sum surprise, its switch and the dim sum release code
names) can never be turned off and may not be modified, removed or bypassed
without written permission. See `LICENSE`.

## Feature conditions

Each feature the software ships is protected by its own condition in `LICENSE`. No one may modify,
remove, disable or bypass a protected feature without written permission.
