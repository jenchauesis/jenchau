/
index (1).html              ← Main website file
README.md
 assets/
    ├── portrait.jpg        ← Your hero portrait photo
    └── projects/
        ├── delvaux/
        │   ├── thumb.jpg   ← Thumbnail shown in project list
        │   ├── 01.jpg
        │   ├── 02.jpg
        │   ├── ...
        │   ├── 08.jpg
        │   ├── 04.mp4      ← Videos (optional)
        │   └── 08.mp4
        ├── ai-variations/
        │   ├── thumb.jpg
        │   ├── 01.jpg ... 08.jpg
        │   └── videos...
        ├── garments/
        ├── avatar/
        ├── esmod/
        └── realtime/

## Build and preview

Run `node build.mjs` from the repository root, then serve `dist` with
`python -m http.server --directory dist`. Vercel uses this same build.

Keep editing the project entries in `pdata` inside `index.html`. The build
generates a standalone page for each entry and connects the homepage cards to
those pages. If a published project title changes, add its existing URL slug
to the `slugs` map in `build.mjs` to preserve shared links.

## Game box collection

The 3D boxes in the Game Design section live in `projects/gamebox`. Edit names,
texts and links in the `BOXES` list of `gamebox.js`, then rebuild the bundle:
`npm i three@0.188.0 && npx esbuild projects/gamebox/gamebox.js --bundle --minify --format=esm --outfile=projects/gamebox/gamebox.bundle.js`
Visitors without WebGL see the original project cards instead.

## Paper cut-outs and artbooks

- `projects/papercut`: the semicircle gallery of the Digital Fashion section. Texts and links are in the `WORKS` list of `papercut.js`; each project has three layers in `img`.
- `projects/artbook`: one HTML + CSS pair per game. Pages are 1600x900 sheets; tabs (`.group`) become separate pages in the PDF.
- After editing an artbook: `node build.mjs && python scripts/artbook-pdf.py`, then commit the new files in `projects/artbook/pdf`.
