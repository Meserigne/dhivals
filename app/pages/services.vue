<script setup lang="ts">
const { t } = useI18n()
useDhivalsSeo('services')
</script>

<template>
  <div>
    <DhivalsInnerHeader
      :title="t('seo.services.h1')"
      :lead="t('seo.services.lead')"
    />
    <DhivalsServicesSection />
    <DhivalsContactSection />
  </div>
</template>
