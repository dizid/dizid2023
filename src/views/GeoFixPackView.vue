<script setup>
// AI Visibility Fix Pack service page, PREVIEW ONLY (T-1260), in English or
// Dutch. Text and the rules for going live are in src/data/geoFixPack.js.
import { computed } from 'vue'
import { useHead } from '@unhead/vue'
import { geoFixPackPages } from '../data/geoFixPack.js'
import GeoIntakeForm from '../components/GeoIntakeForm.vue'

const props = defineProps({
  lang: { type: String, required: true, validator: (value) => value in geoFixPackPages }
})

// Computed, because the language link reuses this same component instance
const page = computed(() => geoFixPackPages[props.lang])
const otherPage = computed(() => geoFixPackPages[props.lang === 'nl' ? 'en' : 'nl'])

useHead(computed(() => ({
  htmlAttrs: { lang: page.value.lang },
  title: page.value.metaTitle,
  meta: [
    { name: 'robots', content: 'noindex, nofollow' },
    { name: 'description', content: page.value.metaDescription }
  ]
})))
</script>

<template>
  <div class="pack-page">
    <p class="pack-banner"><strong>{{ page.previewBanner }}</strong></p>

    <section class="section pack-hero">
      <div class="container">
        <h1 class="pack-title">{{ page.title }}</h1>
        <p class="pack-subtitle">{{ page.subtitle }}</p>
        <p class="pack-price">
          <span class="pack-price-label">{{ page.price.label }}</span>
          <span><strong class="pack-price-amount">{{ page.price.amount }}</strong> {{ page.price.unit }}</span>
          <span class="pack-price-note">{{ page.price.note }}</span>
        </p>
        <a href="#intake" class="btn btn-primary btn-lg">{{ page.ctaLabel }}</a>
        <p class="pack-language">
          <router-link :to="otherPage.path" :hreflang="otherPage.lang" :lang="otherPage.lang">{{ page.otherLanguageLabel }}</router-link>
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="pack-heading">{{ page.deliverablesTitle }}</h2>
        <p class="pack-text">{{ page.deliverablesIntro }}</p>
        <ol class="pack-deliverables">
          <li v-for="item in page.deliverables" :key="item.title">
            <i :class="item.icon" aria-hidden="true"></i>
            <div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.text }}</p>
            </div>
          </li>
        </ol>
        <div class="pack-honest">
          <h3>{{ page.honestTitle }}</h3>
          <p>{{ page.honestText }}</p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="pack-heading">{{ page.fitTitle }}</h2>
        <div class="pack-fit">
          <div>
            <h3>{{ page.fitYesTitle }}</h3>
            <ul>
              <li v-for="item in page.fitYes" :key="item"><i class="fa-solid fa-check" aria-hidden="true"></i>{{ item }}</li>
            </ul>
          </div>
          <div>
            <h3>{{ page.fitNoTitle }}</h3>
            <ul>
              <li v-for="item in page.fitNo" :key="item"><i class="fa-solid fa-xmark" aria-hidden="true"></i>{{ item }}</li>
            </ul>
          </div>
        </div>
        <h2 class="pack-heading pack-about">{{ page.aboutTitle }}</h2>
        <p class="pack-text">{{ page.aboutText }}</p>
      </div>
    </section>

    <section id="intake" class="section pack-intake">
      <div class="container">
        <h2 class="pack-heading">{{ page.intake.title }}</h2>
        <p class="pack-text pack-intake-intro">{{ page.intake.intro }}</p>
        <!-- key: start fresh when the language changes -->
        <GeoIntakeForm :key="page.lang" :text="page.intake" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.pack-page {
  min-height: 100vh;
  padding-top: 80px; /* fixed nav bar */
}

.pack-banner {
  padding: var(--space-3) var(--container-padding);
  text-align: center;
  color: #0a0a0f;
  background: #fbbf24;
}

/* One gap between sections instead of two */
.section + .section {
  padding-top: 0;
}

.pack-title {
  font-size: var(--text-4xl);
  font-weight: 700;
  margin-bottom: var(--space-4);
}

.pack-subtitle {
  font-size: var(--text-lg);
  color: var(--color-text-secondary);
  max-width: 680px;
  line-height: 1.7;
}

.pack-price {
  display: grid;
  gap: var(--space-1);
  margin: var(--space-8) 0 var(--space-6);
}

.pack-price-label {
  font-weight: 600;
  color: #fbbf24;
}

.pack-price-amount {
  font-size: var(--text-3xl);
  color: var(--color-text-primary);
}

.pack-price-note,
.pack-language {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}

.pack-language {
  margin-top: var(--space-6);
}

.pack-language a {
  display: inline-block;
  padding: var(--space-2) 0;
  color: var(--color-accent-light);
}

.pack-heading {
  font-size: var(--text-2xl);
  font-weight: 700;
  margin-bottom: var(--space-3);
}

.pack-text {
  color: var(--color-text-secondary);
  max-width: 680px;
  line-height: 1.7;
}

.pack-deliverables {
  list-style: none;
  padding: 0;
  margin: var(--space-8) 0;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-8);
}

.pack-deliverables li {
  display: flex;
  gap: var(--space-4);
}

.pack-deliverables i {
  flex-shrink: 0;
  width: 28px;
  margin-top: 4px;
  text-align: center;
  font-size: var(--text-xl);
  color: var(--color-accent-light);
}

.pack-deliverables h3,
.pack-honest h3,
.pack-fit h3 {
  font-size: var(--text-lg);
  font-weight: 700;
  margin-bottom: var(--space-2);
}

.pack-deliverables p,
.pack-honest p,
.pack-fit li {
  color: var(--color-text-secondary);
  line-height: 1.6;
}

.pack-honest {
  max-width: 720px;
  padding: var(--space-6);
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-lg);
}

.pack-fit {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-8);
  margin-top: var(--space-6);
}

.pack-fit ul {
  list-style: none;
  padding: 0;
}

.pack-fit li {
  display: flex;
  gap: var(--space-3);
  margin-bottom: var(--space-3);
}

.pack-fit li i {
  width: 18px;
  flex-shrink: 0;
  margin-top: 5px;
  color: var(--color-text-muted);
}

.pack-fit .fa-check {
  color: var(--color-secondary-light);
}

.pack-about {
  margin-top: var(--space-12);
}

.pack-intake {
  scroll-margin-top: 100px; /* below the fixed nav bar */
}

.pack-intake-intro {
  margin-bottom: var(--space-6);
}

@media (max-width: 768px) {
  .pack-title {
    font-size: var(--text-3xl);
  }

  .pack-deliverables,
  .pack-fit {
    grid-template-columns: 1fr;
  }
}
</style>
