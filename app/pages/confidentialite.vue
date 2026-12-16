<script setup lang="ts">
defineI18nRoute({
  paths: {
    en: '/privacy',
    fr: '/confidentialite',
  },
})

const { t, tm, rt } = useI18n()
useDhivalsSeo('privacy')

const paragraphs = computed(() => {
  const value = tm('legal.privacy.paragraphs')
  return Array.isArray(value) ? value.map((node) => rt(node)) : [rt(value)]
})
</script>

<template>
  <div>
    <DhivalsInnerHeader
      :title="t('legal.privacy.title')"
      :lead="t('legal.privacy.lead')"
    />
    <article class="mx-auto max-w-3xl px-6 py-16 text-slate-700 sm:px-10">
      <div class="space-y-5 text-sm leading-relaxed sm:text-base">
        <p v-for="(p, i) in paragraphs" :key="i">
          {{ p }}
        </p>
      </div>
    </article>
  </div>
</template>
