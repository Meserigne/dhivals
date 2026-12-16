<script setup lang="ts">
const { t } = useI18n()
useDhivalsSeo('contact')
</script>

<template>
  <div>
    <DhivalsInnerHeader
      :title="t('seo.contact.h1')"
      :lead="t('seo.contact.lead')"
    />
    <DhivalsContactSection />
  </div>
</template>
