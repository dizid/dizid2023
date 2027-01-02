<script setup>
// The short answer to "what is free, what is paid, and how do I pay?".
// Prices come from src/data/services.js, so they can't drift from the offers.
import { services, quickOffers } from '../data/services.js'

const smallestJob = quickOffers.find((offer) => offer.project === 'ai-notice').price.replace(' fixed', '')
const smallestProject = services[0].price.replace('From ', '')

const steps = [
  {
    kind: 'free',
    label: 'Free',
    title: 'Saying hello',
    text: 'Tell me your idea and you get a fixed-price quote within 24 hours. No obligation.'
  },
  {
    kind: 'paid',
    label: 'Paid',
    title: 'The build',
    text: `Small jobs from ${smallestJob}, projects from ${smallestProject}. You know the price before any work starts.`
  },
  {
    kind: 'pay',
    label: 'How you pay',
    title: 'A normal invoice',
    text: 'In euros, from a Dutch company (KvK).'
  }
]
</script>

<template>
  <ul class="price-clarity" aria-label="What is free, what is paid, and how you pay">
    <li v-for="step in steps" :key="step.kind" class="clarity-card" :class="step.kind">
      <svg class="clarity-art" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
        <circle cx="32" cy="32" r="31" class="art-bg" />
        <!-- free: a speech bubble with a smile -->
        <template v-if="step.kind === 'free'">
          <path d="M18 16h28a7 7 0 0 1 7 7v15a7 7 0 0 1-7 7H32l-11 9 2-9h-5a7 7 0 0 1-7-7V23a7 7 0 0 1 7-7Z" fill="#fff" />
          <path d="M24 28h.1M40 28h.1M24 34q8 7 16 0" class="art-line" />
        </template>
        <!-- paid: a stack of building blocks -->
        <template v-else-if="step.kind === 'paid'">
          <rect x="14" y="35" width="17" height="15" rx="4" fill="#fff" />
          <rect x="33" y="35" width="17" height="15" rx="4" fill="#fbbf24" />
          <rect x="23.500" y="18" width="17" height="15" rx="4" fill="#fff" />
        </template>
        <!-- pay: an invoice with a tick -->
        <template v-else>
          <path d="M19 13h26v38l-4.300-3-4.400 3-4.300-3-4.300 3-4.400-3-4.300 3Z" fill="#fff" />
          <path d="M25 23h14M25 30h14M26 39l4 4 8-8" class="art-line" />
        </template>
      </svg>
      <div>
        <p class="clarity-label">{{ step.label }}</p>
        <h3 class="clarity-title">{{ step.title }}</h3>
        <p class="clarity-text">{{ step.text }}</p>
      </div>
    </li>
  </ul>
</template>

<style scoped>
.price-clarity {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-6);
  margin-bottom: var(--space-12);
  text-align: left;
}

.clarity-card {
  --tone: var(--color-accent);
  display: flex;
  align-items: flex-start;
  gap: var(--space-4);
  padding: var(--space-5);
  background: var(--color-bg-card);
  border: 2px solid color-mix(in srgb, var(--tone) 35%, transparent);
  border-radius: var(--radius-xl);
}

.clarity-card.free {
  --tone: var(--color-secondary);
}

.clarity-card.pay {
  --tone: #be185d;
}

.clarity-art {
  width: 56px;
  height: 56px;
  flex-shrink: 0;
}

.art-bg {
  fill: var(--tone);
}

.art-line {
  fill: none;
  stroke: var(--tone);
  stroke-width: 3.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.clarity-label {
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--tone);
}

.clarity-title {
  font-size: var(--text-lg);
  margin-bottom: var(--space-1);
}

.clarity-text {
  font-size: var(--text-sm);
  line-height: 1.6;
}

@media (max-width: 900px) {
  .price-clarity {
    grid-template-columns: 1fr;
    max-width: 480px;
    margin-left: auto;
    margin-right: auto;
  }
}
</style>
