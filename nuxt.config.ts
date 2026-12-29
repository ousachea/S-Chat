import { outfitCategories, outfits } from './data/outfits'
import { seductivePoses } from './data/seductivePoses'
import { slugify } from './utils/collection'

declare const process: { env: Record<string, string | undefined> }
// GitHub Pages serves the site from /<repository>/ instead of /.
const base = process.env.NUXT_APP_BASE_URL ?? '/'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  // Favorites and edits live in localStorage, so there is nothing useful to render on a server.
  ssr: false,
  spaLoadingTemplate: 'spa-loading.html',
  // Address of the photo service in worker/, set with NUXT_PUBLIC_PHOTOS_URL. Empty hides photo uploads.
  runtimeConfig: { public: { photosUrl: '' } },
  css: ['~/assets/main.css'],
  // Tests run directly in Node and are not part of the app's type program.
  typescript: { tsConfig: { exclude: ['../tests', '../worker'], compilerOptions: { allowImportingTsExtensions: true } } },
  // Give every outfit, style and detailed pose its own file in the static build, so its address works when opened directly.
  nitro: { prerender: { routes: ['/outfits', ...outfitCategories.map((category) => `/outfits/${slugify(category)}`), ...outfits.map((outfit) => `/outfit/${outfit.id}`), ...seductivePoses.map((pose) => `/pose/${pose.id}`)] } },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Character Style & Pose Reference',
      link: [{ rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'robots', content: 'noindex' },
      ],
    },
  },
})
