export const SITE_URL = 'https://mywedding.events';
export const SITE_NAME = 'My Day';
export const WHATSAPP_URL = 'https://wa.me/96178822978';
export const DEFAULT_OG_IMAGE = '/images/digital-wedding-invitation-phone-mockup.png';
export const DEFAULT_OG_IMAGE_WIDTH = 1072;
export const DEFAULT_OG_IMAGE_HEIGHT = 1467;
export const DEFAULT_OG_IMAGE_ALT =
  'A custom digital wedding invitation with RSVP for couples in Lebanon displayed on a phone';

export const LEBANON_REGIONS = [
  { '@type': 'Country', name: 'Lebanon' },
  { '@type': 'City', name: 'Beirut' },
  { '@type': 'AdministrativeArea', name: 'Mount Lebanon' },
  { '@type': 'City', name: 'Jounieh' },
  { '@type': 'City', name: 'Byblos' },
  { '@type': 'City', name: 'Batroun' },
  { '@type': 'City', name: 'Broummana' },
  { '@type': 'City', name: 'Zahle' },
  { '@type': 'City', name: 'Tripoli' },
  { '@type': 'City', name: 'Sidon' },
];

export const SITE_ROUTES = [
  {
    path: '/',
    changeFrequency: 'weekly',
    priority: 1.0,
    languages: {
      'en-LB': '/',
      'ar-LB': '/ar/digital-wedding-invitations-lebanon',
      'x-default': '/',
    },
  },
  {
    path: '/digital-wedding-invitation',
    changeFrequency: 'weekly',
    priority: 0.95,
  },
  {
    path: '/digital-wedding-invitation-with-rsvp',
    changeFrequency: 'weekly',
    priority: 0.95,
    languages: {
      'en-LB': '/digital-wedding-invitation-with-rsvp',
      'ar-LB': '/ar/digital-wedding-invitation-with-rsvp',
      'x-default': '/digital-wedding-invitation-with-rsvp',
    },
  },
  {
    path: '/digital-wedding-invitations-lebanon',
    changeFrequency: 'weekly',
    priority: 0.95,
    languages: {
      'en-LB': '/digital-wedding-invitations-lebanon',
      'ar-LB': '/ar/digital-wedding-invitations-lebanon',
      'x-default': '/digital-wedding-invitations-lebanon',
    },
  },
  {
    path: '/digital-wedding-invitations',
    changeFrequency: 'weekly',
    priority: 0.9,
  },
  {
    path: '/ar/digital-wedding-invitations-lebanon',
    changeFrequency: 'weekly',
    priority: 0.9,
    languages: {
      'ar-LB': '/ar/digital-wedding-invitations-lebanon',
      'en-LB': '/digital-wedding-invitations-lebanon',
      'x-default': '/digital-wedding-invitations-lebanon',
    },
  },
  {
    path: '/ar/digital-wedding-invitation-with-rsvp',
    changeFrequency: 'weekly',
    priority: 0.9,
    languages: {
      'ar-LB': '/ar/digital-wedding-invitation-with-rsvp',
      'en-LB': '/digital-wedding-invitation-with-rsvp',
      'x-default': '/digital-wedding-invitation-with-rsvp',
    },
  },
  {
    path: '/wedding-rsvp-website',
    changeFrequency: 'monthly',
    priority: 0.85,
  },
  {
    path: '/kateb-kteb-invitation',
    changeFrequency: 'monthly',
    priority: 0.8,
  },
  {
    path: '/wedding-photo-qr-code',
    changeFrequency: 'monthly',
    priority: 0.8,
  },
  {
    path: '/online-wedding-invitations',
    changeFrequency: 'monthly',
    priority: 0.8,
  },
  {
    path: '/paperless-wedding-invitations',
    changeFrequency: 'monthly',
    priority: 0.75,
  },
  {
    path: '/custom-wedding-invitation-website',
    changeFrequency: 'monthly',
    priority: 0.75,
  },
  {
    path: '/wedding-photo-sharing-qr-code',
    changeFrequency: 'monthly',
    priority: 0.75,
  },
  {
    path: '/wedding-photo-sharing',
    changeFrequency: 'monthly',
    priority: 0.7,
  },
  {
    path: '/faq',
    changeFrequency: 'monthly',
    priority: 0.6,
  },
  {
    path: '/contact',
    changeFrequency: 'monthly',
    priority: 0.55,
  },
  {
    path: '/privacy-policy',
    changeFrequency: 'yearly',
    priority: 0.3,
  },
  {
    path: '/terms',
    changeFrequency: 'yearly',
    priority: 0.3,
  },
];

export function toAbsoluteUrl(path = '/') {
  if (!path) return SITE_URL;
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

/**
 * Builds complete Next.js Metadata without falling into Next.js App Router's
 * shallow-merge trap (where overriding openGraph drops layout images/siteName).
 */
export function buildPageMetadata({
  path,
  title,
  absoluteTitle = false,
  description,
  keywords,
  ogTitle,
  ogDescription,
  image = DEFAULT_OG_IMAGE,
  imageWidth = DEFAULT_OG_IMAGE_WIDTH,
  imageHeight = DEFAULT_OG_IMAGE_HEIGHT,
  imageAlt = DEFAULT_OG_IMAGE_ALT,
  locale = 'en_LB',
  alternateLocale,
  languages,
}) {
  const resolvedOgTitle = ogTitle || title;
  const resolvedOgDescription = ogDescription || description;
  const resolvedAlternateLocale =
    alternateLocale !== undefined
      ? alternateLocale
      : locale === 'ar_LB'
        ? ['en_LB', 'fr_LB']
        : ['ar_LB', 'fr_LB'];

  const alternates = { canonical: path };
  if (languages && Object.keys(languages).length > 0) {
    alternates.languages = languages;
  }

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates,
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      url: path,
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      locale,
      alternateLocale: resolvedAlternateLocale,
      images: [
        {
          url: image,
          width: imageWidth,
          height: imageHeight,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [image],
    },
  };
}

export function buildBreadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}

export function buildFaqJsonLd(faqs, inLanguage = 'en-LB') {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage,
    mainEntity: faqs.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  };
}

export function buildWebPageJsonLd({ path, name, description, inLanguage = 'en-LB' }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${toAbsoluteUrl(path)}#webpage`,
    url: toAbsoluteUrl(path),
    name,
    description,
    inLanguage,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
  };
}

export function buildServiceJsonLd({
  name,
  serviceType = 'Digital Wedding Invitation Design & RSVP Management',
  path,
  description,
  inLanguage = 'en-LB',
  availableLanguage = ['English', 'Arabic', 'French'],
  includePhotoQrOffer = true,
}) {
  const offers = [
    {
      '@type': 'Offer',
      name:
        inLanguage.startsWith('ar')
          ? 'دعوة زفاف إلكترونية مع تأكيد الحضور (RSVP)'
          : 'Custom Digital Wedding Invitation with RSVP',
      price: '99',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: toAbsoluteUrl(path),
      eligibleRegion: { '@type': 'Country', name: 'Lebanon' },
    },
  ];

  if (includePhotoQrOffer) {
    offers.push({
      '@type': 'Offer',
      name: inLanguage.startsWith('ar') ? 'رمز QR لصور ضيوف العرس' : 'Guest Photo QR Add-on',
      price: '49',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: toAbsoluteUrl('/wedding-photo-qr-code'),
      eligibleRegion: { '@type': 'Country', name: 'Lebanon' },
    });
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: LEBANON_REGIONS,
    audience: {
      '@type': 'Audience',
      audienceType:
        inLanguage.startsWith('ar')
          ? 'العرسان والعرائس في لبنان والاغتراب اللبناني'
          : 'Lebanese brides and grooms in Lebanon and the Lebanese diaspora',
    },
    availableLanguage,
    inLanguage,
    url: toAbsoluteUrl(path),
    description,
    offers,
  };
}

export function buildProductJsonLd({
  name = 'Digital Wedding Invitation with RSVP',
  description,
  path = '/digital-wedding-invitation',
  image = DEFAULT_OG_IMAGE,
  price = '99',
  inLanguage = 'en-LB',
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description,
    inLanguage,
    brand: { '@type': 'Brand', name: SITE_NAME },
    category: 'Wedding Invitations & RSVP',
    image: toAbsoluteUrl(image),
    offers: {
      '@type': 'Offer',
      price: String(price),
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: toAbsoluteUrl(path),
      priceValidUntil: '2099-12-31',
      eligibleRegion: { '@type': 'Country', name: 'Lebanon' },
    },
  };
}

export function buildHowToJsonLd({ name, description, steps, inLanguage = 'en-LB' }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    inLanguage,
    step: steps.map((step, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: step.title,
      text: step.desc,
    })),
  };
}

export function buildSitemapEntries(lastModified = '2026-12-07') {
  return SITE_ROUTES.map(({ path, changeFrequency, priority, languages }) => {
    const entry = {
      url: toAbsoluteUrl(path),
      lastModified,
      changeFrequency,
      priority,
    };
    if (languages) {
      entry.alternates = {
        languages: Object.fromEntries(
          Object.entries(languages).map(([lang, relPath]) => [lang, toAbsoluteUrl(relPath)])
        ),
      };
    }
    return entry;
  });
}
