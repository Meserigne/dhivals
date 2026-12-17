<script setup lang="ts">
const { t, locale } = useI18n()
const config = useRuntimeConfig()

const siteUrl = 'https://www.dhivals.com'

const i18nHead = useLocaleHead({
  addDirAttribute: true,
  addSeoAttributes: true,
})

const jsonLd = computed(() =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'Dhivals',
        url: siteUrl,
        logo: `${siteUrl}/assets/logo.png`,
        email: 'Pmo@dhivals.com',
        description: t('seo.home.description'),
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Dakar',
          addressCountry: 'SN',
        },
        areaServed: [
          { '@type': 'Country', name: 'Senegal' },
          { '@type': 'Place', name: 'West Africa' },
        ],
        sameAs: [
          'https://www.linkedin.com/company/dhivals/',
          'https://www.instagram.com/dhivals/',
        ],
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${siteUrl}/#service`,
        name: 'Dhivals',
        url: siteUrl,
        image: `${siteUrl}/assets/hero1.jpg`,
        email: 'Pmo@dhivals.com',
        parentOrganization: { '@id': `${siteUrl}/#organization` },
        areaServed: [
          { '@type': 'Country', name: 'Senegal' },
          { '@type': 'Place', name: 'West Africa' },
        ],
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Dakar',
          addressCountry: 'SN',
        },
        serviceType: [
          'Strategic consulting',
          'ESG and social performance',
          'ESG au Sénégal et impact social',
          'Stakeholder and territorial engagement',
          'Leadership advisory',
        ],
      },
    ],
  }),
)

useHead(() => {
  const verification = String(config.public.googleSiteVerification || '').trim()
  const meta = [...(i18nHead.value.meta || [])].filter((item) => {
    const name = 'name' in item ? String(item.name || '') : ''
    const property = 'property' in item ? String(item.property || '') : ''
    return !(
      name === 'description' ||
      property === 'og:title' ||
      property === 'og:description' ||
      property === 'og:url'
    )
  })
  if (verification) {
    meta.push({
      name: 'google-site-verification',
      content: verification,
    })
  }

  return {
    htmlAttrs: {
      ...i18nHead.value.htmlAttrs,
      lang: locale.value === 'en' ? 'en' : 'fr',
    },
    link: (i18nHead.value.link || []).filter(
      (l) => !('rel' in l && l.rel === 'canonical'),
    ),
    meta,
    script: [
      {
        type: 'application/ld+json',
        innerHTML: jsonLd.value,
      },
    ],
  }
})
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <div class="flex-1">
      <slot />
    </div>
    <DhivalsSiteFooter />
    <DhivalsBackToTop />
    <DhivalsChatWidget />
  </div>
</template>
