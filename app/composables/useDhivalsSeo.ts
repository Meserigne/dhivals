type SeoPage = 'home' | 'services' | 'approach' | 'contact' | 'legal' | 'privacy' | 'cookies' | 'esg'

const SITE_URL = 'https://www.dhivals.com'
const OG_IMAGE = `${SITE_URL}/assets/hero1.jpg`

export function useDhivalsSeo(page: SeoPage) {
  const { t, locale } = useI18n()
  const route = useRoute()
  const requestURL = useRequestURL()

  const pageUrl = computed(() => {
    const path = route.path.replace(/\/+$/, '') || '/'
    return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
  })

  const title = computed(() => t(`seo.${page}.title`))
  const description = computed(() => t(`seo.${page}.description`))

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: 'website',
    ogUrl: pageUrl,
    ogLocale: () => (locale.value === 'en' ? 'en_US' : 'fr_FR'),
    ogImage: OG_IMAGE,
    ogImageAlt: () => t('seo.ogAlt'),
    ogImageWidth: 1920,
    ogImageHeight: 1280,
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: OG_IMAGE,
    robots: () =>
      requestURL.hostname.includes('vercel.app')
        ? 'noindex,follow'
        : 'index,follow',
  })

  useHead({
    title,
    titleTemplate: '%s',
    link: [{ rel: 'canonical', href: pageUrl }],
  })
}
