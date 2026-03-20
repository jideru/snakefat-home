# Snakefat Homepage

A medieval fantasy hub homepage for the Snakefat universe — built with React + Vite.

## Project Structure

```
snakefat-homepage/
├── public/
│   └── assets/
│       └── images/           ← Drop your app images here
│           ├── snakefat-shield.png
│           ├── snakefat-tavern.png
│           └── snakefat-insider.png
│
├── src/
│   ├── data/
│   │   └── sites.json        ← All site config lives here
│   │
│   ├── components/
│   │   ├── Header.jsx        ← Shield + title banner
│   │   ├── Header.module.css
│   │   ├── TileGrid.jsx      ← Renders the grid of app tiles
│   │   ├── TileGrid.module.css
│   │   ├── SiteTile.jsx      ← Individual clickable app card
│   │   ├── SiteTile.module.css
│   │   ├── Footer.jsx
│   │   └── Footer.module.css
│   │
│   ├── utils/
│   │   └── helpers.js        ← Navigation, image fallbacks, formatting
│   │
│   ├── styles/
│   │   └── theme.css         ← CSS variables and global base styles
│   │
│   ├── App.jsx               ← Root component
│   ├── App.module.css
│   └── main.jsx              ← React entry point
│
├── index.html
├── vite.config.js
└── package.json
```

## Adding a New App Tile

1. Drop the app image into `public/assets/images/`
2. Open `src/data/sites.json` and add an entry to the `sites` array:

```json
{
  "id": "my-new-app",
  "title": "My New App",
  "description": "What this app does.",
  "url": "https://my-app.vercel.app/",
  "image": "/assets/images/my-new-app.png",
  "tag": "Label"
}
```

That's it — the tile renders automatically.

## Getting Started

```bash
npm install
npm run dev
```

## Theme

See `src/styles/theme.css` for all CSS custom properties. The full design spec lives in `THEME.md`.
