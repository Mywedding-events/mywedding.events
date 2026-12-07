import './globals.css';
import { Cormorant_Garamond, Jost } from 'next/font/google';
import {
  SITE_URL,
  SITE_NAME,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_WIDTH,
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_ALT,
  LEBANON_REGIONS,
} from '@/lib/seo';

// Site-wide typography, the only two fonts the design uses:
//   serif (Cormorant Garamond) for headings & display, sans (Jost) for body & UI.
const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const sans = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Digital Wedding Invitations with RSVP in Lebanon | My Day',
    template: '%s | My Day',
  },
  description:
    'Custom digital wedding invitations with RSVP for Lebanese brides and grooms. Share on WhatsApp in English, Arabic or French. One-time $99, unlimited guests.',
  keywords: [
    'digital wedding invitations Lebanon',
    'digital wedding invitation with RSVP',
    'digital wedding invitation with RSVP Lebanon',
    'digital wedding invitations Beirut',
    'Lebanese wedding invitations',
    'WhatsApp wedding invitation Lebanon',
    'wedding RSVP website Lebanon',
    'online wedding invitations Lebanon',
    'e-invitation wedding Lebanon',
    'Kateb Kteb digital invitation',
    'دعوة زفاف إلكترونية مع تأكيد الحضور',
    'دعوات زفاف إلكترونية لبنان',
    'كرت عرس الكتروني لبنان',
    'guest photo QR wedding Lebanon',
  ],
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: 'Weddings & Events',
  alternates: {
    canonical: '/',
    languages: {
      'en-LB': '/',
      'ar-LB': '/ar/digital-wedding-invitations-lebanon',
      'x-default': '/',
    },
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    url: SITE_URL,
    title: 'Digital Wedding Invitations with RSVP in Lebanon | My Day',
    description:
      'Custom digital wedding invitations with RSVP for Lebanese brides and grooms. Share on WhatsApp in English, Arabic or French. One-time $99, unlimited guests.',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: DEFAULT_OG_IMAGE_WIDTH,
        height: DEFAULT_OG_IMAGE_HEIGHT,
        alt: DEFAULT_OG_IMAGE_ALT,
      },
    ],
    locale: 'en_LB',
    alternateLocale: ['ar_LB', 'fr_LB'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digital Wedding Invitations with RSVP in Lebanon | My Day',
    description:
      'Custom digital wedding invitations with RSVP for Lebanese brides and grooms, shared on WhatsApp. One-time $99, unlimited guests.',
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [{ url: '/images/fav_icon.png', type: 'image/png', sizes: '40x40' }],
    shortcut: '/images/fav_icon.png',
    apple: '/images/fav_icon.png',
  },
  manifest: '/manifest.webmanifest',
  other: {
    'geo.region': 'LB',
    'geo.placename': 'Beirut, Lebanon',
    'ICBM': '33.8938, 35.5018',
  },
  formatDetection: {
    email: false,
    telephone: false,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1.0,
  themeColor: '#FFFDF8',
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: 'mywedding.events',
  url: SITE_URL,
  logo: `${SITE_URL}/images/fav_icon.png`,
  image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
  telephone: '+961 78 822 978',
  email: 'hello@mywedding.events',
  priceRange: '$49 - $99',
  currenciesAccepted: 'USD',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Beirut',
    addressCountry: 'LB',
  },
  areaServed: LEBANON_REGIONS,
  knowsLanguage: ['en', 'ar', 'fr'],
  knowsAbout: [
    'Digital wedding invitations in Lebanon',
    'Digital wedding invitation with RSVP tracking',
    'WhatsApp wedding invitations',
    'Bilingual Arabic, English, and French wedding invitations',
    'Kateb Kteb and Lebanese engagement invitations',
    'Wedding Guest Photo QR code galleries',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Digital Wedding Invitations & Event Tools',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Custom Digital Wedding Invitation with RSVP',
          description:
            'Custom-designed digital wedding invitation for Lebanese brides and grooms with built-in RSVP tracking, personalized guest links, venue maps, and music.',
          url: `${SITE_URL}/digital-wedding-invitation`,
        },
        price: '99',
        priceCurrency: 'USD',
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Wedding Guest Photo QR Gallery',
          description:
            'Table QR code so wedding guests scan and upload photos and videos directly into one shared gallery with no app.',
          url: `${SITE_URL}/wedding-photo-qr-code`,
        },
        price: '49',
        priceCurrency: 'USD',
      },
    ],
  },
  description:
    'My Day designs custom digital wedding invitations with RSVP for Lebanese brides and grooms in Lebanon and the diaspora, shared on WhatsApp in English, Arabic or French, plus Guest Photo QR galleries.',
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      telephone: '+961-78-822-978',
      availableLanguage: ['English', 'Arabic', 'French'],
      areaServed: 'LB',
    },
  ],
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: 'mywedding.events',
  url: SITE_URL,
  inLanguage: ['en-LB', 'ar-LB'],
  publisher: { '@id': `${SITE_URL}/#organization` },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
