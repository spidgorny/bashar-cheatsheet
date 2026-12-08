# Bashar Teachings Cheat Sheet

A quick reference to Bashar's teachings, including the Formula, the Five Laws
of Creation, the Seven Steps to Manifestation, and Sacred Circuitry.

**[View the cheat sheet on GitHub Pages](https://spidgorny.github.io/bashar-cheatsheet/)**

The Sacred Circuits gallery displays transparent SVG diagrams. Click an image
to open the full-screen viewer, which advances automatically every 60 seconds;
manual navigation restarts the timer.

## Development

Install dependencies and start the local server:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Page content and circuit
image references are stored in `public/page.json`, which is also available
from the site's footer.

## Deployment

Pushes to `master` deploy to GitHub Pages through GitHub Actions. The workflow
can also be run manually from the Actions tab. In the repository's Pages
settings, the build and deployment source must be set to **GitHub Actions**.

To build the static site locally:

```bash
GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/bashar-cheatsheet npm run build
```

The generated site is written to `out/`.
