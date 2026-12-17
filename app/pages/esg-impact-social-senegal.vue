<script setup lang="ts">
defineI18nRoute({
  paths: {
    en: '/esg-social-impact-senegal',
    fr: '/esg-impact-social-senegal',
  },
})

const { t, tm, rt, locale } = useI18n()
const localePath = useLocalePath()
useDhivalsSeo('esg')

const SITE_URL = 'https://www.dhivals.com'

type FaqNode = { q: string; a: string }
type SectionNode = { title: string; paragraphs: string[] }

const sections = computed(() => {
  const value = tm('esgPage.sections')
  if (!Array.isArray(value)) return []
  return value.map((node) => {
    const item = node as SectionNode
    const paragraphs = Array.isArray(item.paragraphs)
      ? item.paragraphs.map((p) => rt(p))
      : [rt(item.paragraphs)]
    return { title: rt(item.title), paragraphs }
  })
})

const faq = computed(() => {
  const value = tm('esgPage.faq')
  if (!Array.isArray(value)) return []
  return value.map((node) => {
    const item = node as FaqNode
    return { q: rt(item.q), a: rt(item.a) }
  })
})

const pageUrl = computed(() =>
  locale.value === 'en'
    ? `${SITE_URL}/en/esg-social-impact-senegal`
    : `${SITE_URL}/esg-impact-social-senegal`,
)

const jsonLd = computed(() =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl.value}#webpage`,
        name: t('seo.esg.title'),
        headline: t('seo.esg.h1'),
        description: t('seo.esg.description'),
        url: pageUrl.value,
        inLanguage: locale.value === 'en' ? 'en' : 'fr',
        isPartOf: { '@id': `${SITE_URL}/#organization` },
        about: [
          'ESG au Sénégal',
          'impact social',
          'performance sociale',
          'Dakar',
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl.value}#faq`,
        mainEntity: faq.value.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Dhivals',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: t('nav.services'),
            item: locale.value === 'en' ? `${SITE_URL}/en/services` : `${SITE_URL}/services`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: t('seo.esg.h1'),
            item: pageUrl.value,
          },
        ],
      },
    ],
  }),
)

useHead(() => ({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: jsonLd.value,
    },
  ],
}))
</script>

<template>
  <div class="bg-white">
    <DhivalsInnerHeader
      :title="t('seo.esg.h1')"
      :lead="t('seo.esg.lead')"
    />
    <article class="bg-white mx-auto max-w-3xl px-6 py-16 text-slate-700 sm:px-10 sm:py-20">
      <section
        v-for="(section, index) in sections"
        :key="section.title"
        class="mb-12 last:mb-0"
      >
        <h2
          class="flex items-start gap-3 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
        >
          <span
            class="mt-1 h-6 w-1 shrink-0 rounded-full bg-dh-teal"
            aria-hidden="true"
          />
          {{ section.title }}
        </h2>
        <div class="mt-5 space-y-4 text-sm leading-relaxed sm:text-base">
          <p v-for="(p, i) in section.paragraphs" :key="`${index}-${i}`">
            {{ p }}
          </p>
        </div>
      </section>

      <p class="mt-10 text-sm leading-relaxed sm:text-base">
        <NuxtLink
          :to="localePath({ name: 'services' })"
          class="font-semibold text-dh-teal underline-offset-4 hover:underline"
        >
          {{ t('esgPage.servicesLink') }}
        </NuxtLink>
        <span class="text-slate-400"> · </span>
        <NuxtLink
          :to="localePath({ name: 'approche' })"
          class="font-semibold text-dh-teal underline-offset-4 hover:underline"
        >
          {{ t('esgPage.approachLink') }}
        </NuxtLink>
      </p>

      <section class="mt-16 border-t border-slate-200 pt-12" aria-labelledby="esg-faq">
        <h2 id="esg-faq" class="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          {{ t('esgPage.faqTitle') }}
        </h2>
        <dl class="mt-8 space-y-8">
          <div v-for="item in faq" :key="item.q">
            <dt class="font-semibold text-slate-900">
              {{ item.q }}
            </dt>
            <dd class="mt-2 text-sm leading-relaxed sm:text-base">
              {{ item.a }}
            </dd>
          </div>
        </dl>
      </section>

      <aside
        class="mt-16 rounded-2xl bg-dh-gold px-6 py-6 text-slate-900 sm:px-8 sm:py-8"
      >
        <p class="text-lg font-bold">
          {{ t('esgPage.cta') }}
        </p>
        <p class="mt-2 text-sm leading-relaxed sm:text-base">
          {{ t('esgPage.ctaLead') }}
        </p>
        <NuxtLink
          :to="localePath({ name: 'contact' })"
          class="mt-5 inline-flex rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
        >
          {{ t('nav.ctaWork') }}
        </NuxtLink>
      </aside>
    </article>
  </div>
</template>
