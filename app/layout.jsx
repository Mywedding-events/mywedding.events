import './globals.css';
import { Cormorant_Garamond, Jost } from 'next/font/google';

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

const SITE_URL = 'https://mywedding.events';
const SITE_NAME = 'My Day';
const OG_IMAGE = '/images/digital-wedding-invitation-phone-mockup.png';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Digital Wedding Invitations with RSVP in Lebanon | My Day',
    template: '%s | My Day',
  },
  description:
    'Lebanon’s digital wedding invitations with RSVP. Custom e-invites for weddings, engagements, Kateb Kteb and baptisms, shared on WhatsApp. One-time $99, unlimited guests, Guest Photo QR for $49.',
  keywords: [
    'digital wedding invitation Lebanon',
    'digital wedding invitations Lebanon',
    'wedding invitation with RSVP Lebanon',
    'online wedding invitation Lebanon',
    'e-invitation Lebanon',
    'wedding RSVP Lebanon',
    'WhatsApp wedding invitation',
    'wedding invitation Beirut',
    'دعوة زفاف إلكترونية',
    'دعوات أعراس لبنان',
    'digital invitation',
    'digital invitations',
    'online invitation',
    'e-invite',
    'wedding invitation',
    'engagement invitation',
    'Kateb Kteb invitation',
    'baptism invitation',
    'birthday invitation',
    'Awwal Erbene invitation',
    'invitation with RSVP',
    'custom digital invitation',
    'guest photo QR',
    'invitation website',
    'paperless invitation',
  ],
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: 'Events',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    url: SITE_URL,
    title: 'My Day: Digital Wedding Invitations with RSVP in Lebanon',
    description:
      'Custom digital wedding invitations with RSVP for couples in Lebanon and the Lebanese diaspora. Shared on WhatsApp, unlimited guests, one-time $99. Guest Photo QR available for $49.',
    images: [
      {
        url: OG_IMAGE,
        width: 1072,
        height: 1467,
        alt: 'A digital wedding invitation with RSVP shown on a phone',
      },
    ],
    locale: 'en_LB',
    alternateLocale: ['ar_LB'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'My Day: Digital Wedding Invitations with RSVP in Lebanon',
    description:
      'Custom digital wedding invitations with RSVP, shared on WhatsApp. Unlimited guests, one-time $99. Guest Photo QR available for $49.',
    images: [OG_IMAGE],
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
    icon: [
      { url: '/images/fav_icon.png', type: 'image/png', sizes: '40x40' },
    ],
    shortcut: '/images/fav_icon.png',
    apple: '/images/fav_icon.png',
  },
  manifest: '/manifest.webmanifest',
  other: {
    'geo.region': 'LB',
    'geo.placename': 'Lebanon',
  },
  formatDetection: {
    email: false,
    telephone: false,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1.0,
  themeColor: '#ffffff',
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: 'mywedding.events',
  url: SITE_URL,
  logo: `${SITE_URL}/images/fav_icon.png`,
  image: `${SITE_URL}${OG_IMAGE}`,
  telephone: '+961 78 822 978',
  email: 'hello@mywedding.events',
  priceRange: '$49 - $99',
  currenciesAccepted: 'USD',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'LB',
  },
  areaServed: [
    { '@type': 'Country', name: 'Lebanon' },
    { '@type': 'City', name: 'Beirut' },
  ],
  knowsLanguage: ['en', 'ar', 'fr'],
  sameAs: [],
  description:
    'My Day designs digital wedding invitations with RSVP for couples in Lebanon and the Lebanese diaspora, as well as invitations for engagements, Kateb Kteb, baptisms, birthdays and Awwal Erbene, plus a Guest Photo QR for $49.',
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
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: ['en', 'ar'],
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
