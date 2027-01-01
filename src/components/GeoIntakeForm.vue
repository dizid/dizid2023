<script setup>
// 3-step intake for the AI Visibility Fix Pack preview (T-1260). It only builds
// a mailto: link: nothing is sent to or stored on a server, and there is no payment.
import { computed, nextTick, reactive, ref, watch } from 'vue'
import { buildIntakeMailto, buildIntakeMessage, CONTACT_EMAIL, isWebsiteAddress, PLATFORMS } from '../data/geoFixPack.js'

const props = defineProps({
  // `intake` block of one language in src/data/geoFixPack.js
  text: { type: Object, required: true }
})

const STEPS = ['website', 'platform', 'business']
const stepIndex = ref(0)
const currentStep = computed(() => STEPS[stepIndex.value])
const isLastStep = computed(() => stepIndex.value === STEPS.length - 1)

const answers = reactive({ website: '', platform: '', city: '', trade: '' })
const errors = reactive({ website: '', platform: '', city: '', trade: '' })
const formElement = ref(null)
const stepHeading = ref(null)

const platformOptions = computed(() => [...PLATFORMS, props.text.otherPlatform])

// Which fields belong to a step (in the order on screen), and when each one is filled in correctly
const stepFields = { website: ['website'], platform: ['platform'], business: ['trade', 'city'] }
const isValid = (field) => (field === 'website' ? isWebsiteAddress(answers.website) : answers[field].trim() !== '')

const message = computed(() => buildIntakeMessage(props.text.email, answers))
const mailtoLink = computed(() => buildIntakeMailto(props.text.email, answers))
const isComplete = computed(() => Object.keys(answers).every(isValid))

// An error disappears as soon as its field is right
watch(answers, () => {
  Object.keys(errors).forEach((field) => { if (isValid(field)) errors[field] = '' })
})

// Shows an error per wrong field and puts the cursor in the first one
function validateStep() {
  const fields = stepFields[currentStep.value]
  fields.forEach((field) => { errors[field] = isValid(field) ? '' : props.text.errors[field] })
  const firstWrong = fields.find((field) => errors[field])
  if (firstWrong) formElement.value.querySelector(`[name="${firstWrong}"]`)?.focus()
  return !firstWrong
}

async function goToStep(index) {
  stepIndex.value = index
  await nextTick()
  stepHeading.value.focus() // so screen readers and keyboards follow along
}

function handleSubmit() {
  if (!validateStep()) return
  if (isLastStep.value) {
    window.location.href = mailtoLink.value
  } else {
    goToStep(stepIndex.value + 1)
  }
}
</script>

<template>
  <form ref="formElement" class="intake card" novalidate @submit.prevent="handleSubmit">
    <p class="intake-progress">{{ text.stepLabel(stepIndex + 1, STEPS.length) }}</p>
    <h3 ref="stepHeading" class="intake-question" tabindex="-1">{{ text.steps[currentStep] }}</h3>

    <div v-if="currentStep === 'website'" class="intake-field">
      <label for="intake-website">{{ text.websiteLabel }}</label>
      <input
        id="intake-website"
        v-model="answers.website"
        name="website"
        type="text"
        inputmode="url"
        autocomplete="url"
        autocapitalize="none"
        spellcheck="false"
        :placeholder="text.websitePlaceholder"
        :aria-invalid="!!errors.website"
        aria-describedby="intake-website-error"
      />
      <p id="intake-website-error" class="intake-error" role="alert">{{ errors.website }}</p>
    </div>

    <fieldset v-else-if="currentStep === 'platform'" class="intake-field" aria-describedby="intake-platform-error">
      <legend>{{ text.platformLabel }}</legend>
      <div class="intake-options">
        <label v-for="option in platformOptions" :key="option" class="intake-option">
          <input v-model="answers.platform" type="radio" name="platform" :value="option" />
          {{ option }}
        </label>
      </div>
      <p id="intake-platform-error" class="intake-error" role="alert">{{ errors.platform }}</p>
    </fieldset>

    <template v-else>
      <div class="intake-field">
        <label for="intake-trade">{{ text.tradeLabel }}</label>
        <input
          id="intake-trade"
          v-model="answers.trade"
          name="trade"
          type="text"
          :placeholder="text.tradePlaceholder"
          :aria-invalid="!!errors.trade"
          aria-describedby="intake-trade-error"
        />
        <p id="intake-trade-error" class="intake-error" role="alert">{{ errors.trade }}</p>
      </div>
      <div class="intake-field">
        <label for="intake-city">{{ text.cityLabel }}</label>
        <input
          id="intake-city"
          v-model="answers.city"
          name="city"
          type="text"
          autocomplete="address-level2"
          :placeholder="text.cityPlaceholder"
          :aria-invalid="!!errors.city"
          aria-describedby="intake-city-error"
        />
        <p id="intake-city-error" class="intake-error" role="alert">{{ errors.city }}</p>
      </div>

      <!-- The exact email text, also for visitors without an email app -->
      <div v-if="isComplete" class="intake-message">
        <h4>{{ text.messageTitle }}</h4>
        <pre>{{ message }}</pre>
        <p>{{ text.fallback }} <a :href="`mailto:${CONTACT_EMAIL}`">{{ CONTACT_EMAIL }}</a>.</p>
      </div>
    </template>

    <div class="intake-buttons">
      <button v-if="stepIndex > 0" type="button" class="btn btn-secondary" @click="goToStep(stepIndex - 1)">
        {{ text.back }}
      </button>
      <button type="submit" class="btn btn-primary">{{ isLastStep ? text.send : text.next }}</button>
    </div>
  </form>
</template>

<style scoped>
.intake {
  max-width: 640px;
}

.intake-progress {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-1);
}

.intake-question {
  font-size: var(--text-xl);
  font-weight: 700;
  margin-bottom: var(--space-6);
  scroll-margin-top: 100px;
}

/* Only focused by script, to move the reading position */
.intake-question:focus {
  outline: none;
}

.intake-field {
  border: 0;
  padding: 0;
  margin: 0 0 var(--space-4);
  min-width: 0;
}

.intake-field > label,
.intake-field > legend {
  display: block;
  font-weight: 600;
  margin-bottom: var(--space-2);
}

.intake-field input[type='text'] {
  width: 100%;
  min-height: 48px;
  padding: var(--space-3) var(--space-4);
  font: inherit; /* 16px: iOS doesn't zoom in on focus */
  color: var(--color-text-primary);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-text-muted);
  border-radius: var(--radius-md);
}

.intake-field input[aria-invalid='true'] {
  border-color: #f87171;
}

.intake-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--space-2);
}

.intake-option {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-height: 48px;
  padding: var(--space-2) var(--space-4);
  border: 1px solid var(--color-border-light);
  border-radius: var(--radius-md);
  cursor: pointer;
}

.intake-option:has(input:checked) {
  border-color: var(--color-accent-light);
  background: var(--color-bg-tertiary);
}

.intake-option input {
  width: 18px;
  height: 18px;
  accent-color: var(--color-accent-light);
}

.intake-field input:focus-visible {
  outline: 2px solid var(--color-accent-light);
  outline-offset: 2px;
}

.intake-error {
  min-height: 1.5em; /* keeps the buttons in place when an error appears */
  margin-top: var(--space-1);
  font-size: var(--text-sm);
  color: #f87171;
}

.intake-message {
  margin-bottom: var(--space-6);
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
}

.intake-message h4 {
  color: var(--color-text-primary);
  margin-bottom: var(--space-2);
}

.intake-message pre {
  font-family: inherit;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  padding: var(--space-4);
  margin-bottom: var(--space-3);
  background: var(--color-bg-secondary);
  border-radius: var(--radius-md);
}

.intake-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}
</style>
