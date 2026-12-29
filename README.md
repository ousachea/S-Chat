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

Each style has its own address, such as `/outfits/luxury`, and so does each outfit, such as `/outfit/outfit-04`. The outfit's page shows a 3D model built from its drawing with three.js. The side and back come from `data/outfitBacks.ts`, which also supplies the wording on the page. Where shoes and accessories sit on the figure is in `utils/wear.ts`. Lighting is in `utils/studio.ts`, fabric finishes in `utils/fabricMaterial.ts`. Keep `three` below 0.188 until `postprocessing` supports it.

The Sexy & Seductive poses are in `data/seductivePoses.ts`. Each has its own address, such as `/pose/pose-21`, and an image prompt built by `posePrompt` in `utils/collection.ts`. They show drawings until you add a full-body photo through `image`.

Added outfits, favorites, and edited descriptions are stored in this browser's localStorage. Clearing site data removes them.

## GitHub Pages

Every push to `main` runs `.github/workflows/pages.yml`, which tests, builds and publishes the site. The published site is public. Favorites and edits stay in each visitor's own browser.

## Outfit photos

Photos added on an outfit's page are stored in Cloudflare R2 through the small Worker in `worker/`. Everyone can see them; adding and removing needs the upload key.

```sh
cd worker
npx wrangler r2 bucket create s-chat-photos
npx wrangler deploy
npx wrangler secret put UPLOAD_KEY   # use a long random key
```

Then set the Worker's address as the GitHub repository variable `PHOTOS_URL`, or as `NUXT_PUBLIC_PHOTOS_URL` when running locally. Without it, the photo buttons are hidden. To change the key, run the last command again.
