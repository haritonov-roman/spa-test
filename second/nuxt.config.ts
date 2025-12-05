// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    baseUrl: '/second',
  },
  extends: [
    [
      'github:haritonov-roman/core-layer#master'
    ]
  ],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true }
})
