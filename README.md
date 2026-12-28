# Character Style & Pose Reference

A personal reference library built with Nuxt 3. It runs entirely in the browser.

```sh
npm install
npm run dev        # http://localhost:3000
npm test
npm run generate   # static site in .output/public
```

All content is in `data/`. To add a picture, put the file in `public/images/` and set `image: '/images/file.jpg'` on the outfit or pose, or use a full URL.

Use **Add outfit** on the Outfit Collection page to create your own outfits without editing code.

Each style has its own address, such as `/outfits/luxury`. **View in 3D** builds a model from the outfit's drawing with three.js. The side and back come from `data/outfitBacks.ts`, which also supplies the wording on each card. Where shoes and accessories sit on the figure is in `utils/wear.ts`. Lighting presets are in `utils/studio.ts`, fabric finishes in `utils/fabricMaterial.ts`. Keep `three` below 0.188 until `postprocessing` supports it.

Added outfits, favorites, and edited descriptions are stored in this browser's localStorage. Clearing site data removes them.

## GitHub Pages

Every push to `main` runs `.github/workflows/pages.yml`, which tests, builds and publishes the site. The published site is public even though the repository is private. Favorites and edits stay in each visitor's own browser.
