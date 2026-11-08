# Davide Carusio portfolio replica

Replica of https://davidecarusio.it/en, retrieved on 8 November 2026.
The original Webflow document, responsive CSS and animation scripts are preserved.

## Run

```sh
npm install
npm run dev
```

Open http://localhost:5173/en. English is also available at `/`.
The Italian version is `/it.html`.

```sh
npm run build
npm run preview
```

The deployable output is `dist/`, with an explicit `/en/index.html`.

## Source

- `index.html`: English markup and inline interactions.
- `public/it.html`: Italian markup.
- `public/css/`: original responsive styles.
- `public/fonts/`, `public/images/`, `public/videos/`: local media.
- `public/js/`, `public/vendor/`: Webflow and animation runtimes.

The original React scaffold in `src/` is retained but is not the entry point.
The static document preserves the original Webflow behavior.

Cal.eu booking requires internet access. Project, social and email links retain
original destinations. The independently hosted websites linked by project cards
are outside this replica. Original identity, contact details and privacy text
are preserved.

`scripts/browser-qa.mjs` checks desktop/mobile layout and FAQ activation through
an existing Chrome debugging session on port 9222.
The Python mirror scripts document resource acquisition; they require network
access and are not needed to run or build the site.
