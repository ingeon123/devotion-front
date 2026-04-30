<template>
  <div class="auth-page">
    <header class="auth-header">
      <div class="auth-header__inner">
        <RouterLink :to="ROUTES.HOME" class="auth-logo">
          <span class="auth-logo__mark">N</span>
          <span>Dev Notion</span>
        </RouterLink>
        <RouterLink :to="actionTo" class="auth-link">{{ actionText }}</RouterLink>
      </div>
    </header>

    <main class="auth-shell">
      <section class="auth-copy">
        <p class="auth-copy__eyebrow">{{ eyebrow }}</p>
        <h1 class="auth-copy__title" v-html="title"></h1>
        <p class="auth-copy__description">{{ description }}</p>
        <ul class="auth-points">
          <li v-for="point in points" :key="point">{{ point }}</li>
        </ul>
      </section>

      <slot />
    </main>
  </div>
</template>

<script setup>
import { ROUTES } from '../../../constants/routes'

defineProps({
  actionTo: {
    type: String,
    required: true
  },
  actionText: {
    type: String,
    required: true
  },
  eyebrow: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  points: {
    type: Array,
    required: true
  }
})
</script>
