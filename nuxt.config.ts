import { outfitCategories } from './data/outfits'
import { slugify } from './utils/collection'

declare const process: { env: Record<string, string | undefined> }
// GitHub Pages serves the site from /<repository>/ instead of /.
const base = process.env.NUXT_APP_BASE_URL ?? '/'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  // Favorites and edits live in localStorage, so there is nothing useful to render on a server.
  ssr: false,
  css: ['~/assets/main.css'],
  // Tests run directly in Node and are not part of the app's type program.
  typescript: { tsConfig: { exclude: ['../tests'], compilerOptions: { allowImportingTsExtensions: true } } },
  // Give every outfit style its own file in the static build, so its address works when opened directly.
  nitro: { prerender: { routes: ['/outfits', ...outfitCategories.map((category) => `/outfits/${slugify(category)}`)] } },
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
