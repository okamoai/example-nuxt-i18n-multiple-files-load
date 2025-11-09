// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  ssr: false,
  devtools: { enabled: false },
  modules: ['@nuxtjs/i18n'],
  i18n: {
    vueI18n: './i18n.config.ts',
    locales: [
      {
        code: 'ja',
        iso: 'ja-JP',
        name: '日本語',
        files: ['ja/page.json', ...Array.from({ length: 10 }, (_, i) => `ja/locale${i + 1}.json`)]
      },
      {
        code: 'en',
        iso: 'en-US',
        name: 'English',
        files: ['en/page.json', ...Array.from({ length: 10 }, (_, i) => `en/locale${i + 1}.json`)]
      },
      {
        code: 'zh-Hans',
        iso: 'zh-CN',
        name: '简体中文',
        files: ['zh-Hans/page.json', ...Array.from({ length: 10 }, (_, i) => `zh-Hans/locale${i + 1}.json`)]
      },
      {
        code: 'zh-Hant',
        iso: 'zh-TW',
        name: '繁體中文',
        files: ['zh-Hant/page.json', ...Array.from({ length: 10 }, (_, i) => `zh-Hant/locale${i + 1}.json`)]
      }
    ],
    defaultLocale: 'ja',
  }
})