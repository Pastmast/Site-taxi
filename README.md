# Better call Mike - Premium Taxi Landing

One-page responsive landing page for premium taxi service in San Francisco.

## Stack

- HTML5 (semantic)
- SCSS (BEM, split by blocks)
- CSS (precompiled for instant Live Server preview)
- Vanilla JavaScript

## Run locally

1. Open project in your editor.
2. Start Live Server from `index.html`.

The page works immediately because `assets/css/style.css` is already included.

## SCSS workflow

If you want to rebuild styles from SCSS:

```bash
npm install
npm run scss:build
```

Or watch changes:

```bash
npm run scss:watch
```

## Project structure

- `index.html`
- `assets/css/normalize.css`
- `assets/css/style.css`
- `assets/img/*`
- `assets/js/main.js`
- `assets/scss/main.scss`
- `assets/scss/base/*.scss`
- `assets/scss/layout/*.scss`
- `assets/scss/blocks/*.scss`
