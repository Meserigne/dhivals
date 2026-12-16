<script setup lang="ts">
defineI18nRoute({
  paths: {
    en: '/approach',
    fr: '/approche',
  },
})

const { t } = useI18n()
useDhivalsSeo('approach')
</script>

<template>
  <div>
    <DhivalsInnerHeader
      :title="t('seo.approach.h1')"
      :lead="t('seo.approach.lead')"
    />
    <DhivalsApproachSection />
    <DhivalsWhySection />
    <DhivalsContactSection />
  </div>
</template>
