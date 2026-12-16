<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const is404 = computed(() => Number(props.error?.statusCode) === 404)
const title = computed(() =>
  is404.value ? 'Page introuvable — Dhivals' : 'Dhivals — Conseil stratégique, ESG et impact au Sénégal',
)

useHead({
  title,
  titleTemplate: '%s',
  meta: [
    { name: 'robots', content: 'noindex, nofollow' },
    { name: 'description', content: 'Dhivals, cabinet de conseil stratégique et ESG à Dakar.' },
  ],
})

function goHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-white">
    <div class="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-16">
      <p class="text-sm font-medium tracking-wide text-teal-400">Dhivals</p>
      <h1 class="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
        {{ is404 ? 'Cette page n’existe pas.' : 'Cette page est momentanément indisponible.' }}
      </h1>
      <p class="mt-4 max-w-xl text-base leading-relaxed text-white/75">
        {{
          is404
            ? 'Le lien est peut-être ancien. Revenez à l’accueil pour découvrir le cabinet.'
            : 'Nous travaillons à rétablir l’accès. Revenez à l’accueil ou réessayez dans un instant.'
        }}
      </p>
      <div class="mt-8">
        <button
          type="button"
          class="inline-flex items-center rounded-full bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-500"
          @click="goHome"
        >
          Retour à l’accueil
        </button>
      </div>
    </div>
  </div>
</template>
