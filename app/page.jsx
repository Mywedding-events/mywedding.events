import './home.css';
import Header from '@/components/Header';
import Slider from '@/components/Slider';

export const metadata = {
  title: { absolute: 'Digital Wedding Invitations with RSVP in Lebanon | My Day' },
  description:
    'Custom digital wedding invitations with RSVP for couples in Lebanon, shared on WhatsApp. Also engagements, Kateb Kteb and baptisms. One-time $99, unlimited guests.',
  alternates: {
    canonical: '/',
    languages: { 'en-LB': '/', 'ar-LB': '/ar/digital-wedding-invitations-lebanon', 'x-default': '/' },
  },
  openGraph: {
    url: '/',
    title: 'My Day: Digital Wedding Invitations with RSVP in Lebanon',
    description:
      'Custom digital wedding invitations with RSVP for couples in Lebanon, shared on WhatsApp. Unlimited guests for a one-time $99, plus a Guest Photo QR for $49.',
  },
};

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Digital Invitation',
  description:
    'A beautifully crafted digital invitation tailored to your occasion, weddings, engagements, Kateb Kteb, baptisms, birthdays, Awwal Erbene and more. Includes RSVP management, custom guest links, music, and location with map.',
  brand: { '@type': 'Brand', name: 'My Day' },
  category: 'Invitations',
  image: 'https://mywedding.events/images/digital-wedding-invitation-phone-mockup.png',
  offers: {
    '@type': 'Offer',
    price: '99',
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
    url: 'https://mywedding.events/digital-wedding-invitation',
    priceValidUntil: '2099-12-31',
  },
};

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Digital Invitation Design',
  provider: { '@id': 'https://mywedding.events/#organization' },
  areaServed: { '@type': 'Country', name: 'Lebanon' },
  description:
    'Custom-designed digital invitations for every occasion with RSVP management, custom guest links, location with map, and music, plus an optional Guest Photo QR for collecting every guest photo.',
  offers: {
    '@type': 'Offer',
    price: '99',
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
  },
};

export default function HomePage() {
  return (
    <div className="home" data-screen-label="Home">
      <Header centered withBrand={false} />
      <h1 className="visually-hidden">
        My Day: Digital Wedding Invitations with RSVP in Lebanon. Beautifully crafted, fully
        customized, one-time $99
      </h1>
      <p className="visually-hidden">
        My Day creates beautiful digital wedding invitations with RSVP for couples in Lebanon and
        the Lebanese diaspora, shared on WhatsApp in English or Arabic, as well as invitations
        for engagements, Kateb Kteb,
        baptisms, birthdays, Awwal Erbene and more, with RSVP management, custom guest links,
        location and map, and music for a one-time $99, unlimited invitees, no subscriptions.
        Add the Guest Photo QR, which collects every guest&apos;s photos into one shared
        gallery, for a one-time $49.
      </p>
      <nav className="visually-hidden" aria-label="Lebanon">
        <a href="/digital-wedding-invitations-lebanon">Digital wedding invitations in Lebanon</a>
        <a href="/ar/digital-wedding-invitations-lebanon" lang="ar">دعوات زفاف إلكترونية في لبنان</a>
        <a href="/kateb-kteb-invitation">Kateb Kteb digital invitation</a>
      </nav>
      <Slider />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
    </div>
  );
}
