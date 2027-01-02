<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useHead } from '@unhead/vue'
import NavBar from './components/NavBar.vue'
import FooterSection from './components/FooterSection.vue'

// Pages that use the warm "liever maken" theme (assets/styles/warm.css)
const WARM_PAGES = ['home', 'hire']
const route = useRoute()
const isWarmPage = computed(() => WARM_PAGES.includes(route.name))

// Sitewide structured data — doesn't vary per route, unlike title/description/OG
// (those are set per-view via useHead in HomeView/ProjectsView/HireView).
// The share image is sitewide too: no view sets its own, so every page shared on
// LinkedIn/X/WhatsApp shows public/og-image.png (1200x630).
// lang: the site is English; the Dutch AI-features page overrides it, and
// without this default <html lang> would be empty after leaving that page.
useHead({
  htmlAttrs: { lang: 'en' },
  meta: [
    { property: 'og:image', content: 'https://dizid.com/og-image.png' },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: 'Dizid: your software project, built and managed by one person. Marc de Ruijter, developer and project lead.' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:image', content: 'https://dizid.com/og-image.png' }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': 'https://dizid.com/#organization',
        name: 'Dizid',
        url: 'https://dizid.com',
        founder: { '@id': 'https://dizid.com/#marc' },
        logo: 'https://dizid.com/dizid-logo.svg',
        email: 'marc@dizid.com',
        sameAs: [
          'https://github.com/dizid',
          'https://linkedin.com/in/dizid',
          'https://twitter.com/dizid',
          'https://dev.to/dizid'
        ]
      })
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        '@id': 'https://dizid.com/#marc',
        name: 'Marc de Ruijter',
        jobTitle: 'Full-stack developer',
        url: 'https://dizid.com/',
        worksFor: { '@id': 'https://dizid.com/#organization' },
        sameAs: ['https://linkedin.com/in/dizid', 'https://github.com/dizid']
      })
    }
  ]
})
</script>

<template>
  <div class="app" :class="{ 'theme-warm': isWarmPage }">
    <NavBar />
    <main>
      <router-view />
    </main>
    <FooterSection />
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
}

main {
  position: relative;
}
</style>
