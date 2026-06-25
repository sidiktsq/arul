// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/content',
  ],
  css: [
    '~/assets/css/main.css'
  ],
  app: {
    head: {
      title: 'Portofolio M. Khoirul Azam',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Portofolio Muhamad Khoirul Azam - Web Developer, Content Creator, dan Videografer. Lulusan SMK Mahaputra Cerdas Utama.' }
      ]
    }
  },
  devtools: { enabled: true },
  compatibilityDate: '2024-04-03',
})
