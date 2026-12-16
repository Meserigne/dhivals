<script setup lang="ts">
const { t, tm, rt } = useI18n()
useDhivalsSeo('cookies')

const paragraphs = computed(() => {
  const value = tm('legal.cookies.paragraphs')
  return Array.isArray(value) ? value.map((node) => rt(node)) : [rt(value)]
})
</script>

<template>
  <div>
    <DhivalsInnerHeader
      :title="t('legal.cookies.title')"
      :lead="t('legal.cookies.lead')"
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
