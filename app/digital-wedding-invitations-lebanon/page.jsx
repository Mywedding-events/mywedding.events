import '../landing.css';
import SeoLandingPage from '@/components/SeoLandingPage';

const PATH = '/digital-wedding-invitations-lebanon';
const AR_PATH = '/ar/digital-wedding-invitations-lebanon';
const TITLE = 'Wedding Invitations Lebanon: Digital, WhatsApp & RSVP';
const DESCRIPTION =
  'Custom digital wedding invitations with RSVP for couples in Lebanon. Share on WhatsApp, track every reply, reach guests abroad. One-time $99, unlimited guests.';

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'digital wedding invitations Lebanon',
    'wedding invitation with RSVP Lebanon',
    'online wedding invitation Lebanon',
    'e-invitation Lebanon',
    'WhatsApp wedding invitation Lebanon',
    'wedding invitation Beirut',
    'wedding RSVP Lebanon',
    'Lebanese wedding invitation',
  ],
  alternates: {
    canonical: PATH,
    languages: { 'en-LB': PATH, 'ar-LB': AR_PATH, 'x-default': PATH },
  },
  openGraph: {
    url: PATH,
    title: TITLE,
    description: DESCRIPTION,
    locale: 'en_LB',
  },
};

const highlights = [
  { title: 'Made for sharing on WhatsApp', desc: 'One link that opens instantly in every chat and family group' },
  { title: 'RSVP tracking built in', desc: 'Know who is coming, from Beirut to Montreal, without calling around' },
  { title: 'A personal link for each guest', desc: 'Each family or guest sees their own name on the invitation' },
  { title: 'Church, mosque and venue maps', desc: 'Ceremony and reception locations open straight in Google Maps or Waze' },
  { title: 'English, Arabic or both', desc: 'Wording that fits your families and your guests' },
  { title: 'Unlimited guests, one-time $99', desc: 'Priced in USD, no per-guest fees, no subscriptions' },
];

const sections = [
  {
    eyebrow: 'Why couples in Lebanon go digital',
    heading: 'Lebanese weddings are big. Your invitation should keep up.',
    paragraphs: [
      'A Lebanese guest list rarely stops at a hundred names. Between both families, friends, colleagues and relatives abroad, printing, wrapping and hand-delivering every card takes weeks, and the RSVP still ends up being a long round of phone calls.',
      'A digital wedding invitation keeps the elegance of a custom design and moves everything else onto one link: the wedding details, the ceremony and reception locations, your music, and an RSVP form that records each reply for you.',
    ],
    items: null,
  },
  {
    eyebrow: 'Built for WhatsApp',
    heading: 'Send it the way everyone in Lebanon already talks',
    paragraphs: [
      'Your invitation is a link, so it travels perfectly over WhatsApp, the app your guests use every day. Send it to individual guests, drop it in the family group, or share it on Instagram stories.',
      'Guests tap the link and the invitation opens in their browser: no app, no download, no account. They read the details, open the map and confirm attendance in a couple of taps.',
    ],
    items: null,
  },
  {
    eyebrow: 'Guests in Lebanon and abroad',
    heading: 'One invitation for family in Beirut and cousins in Dubai, Paris or Sydney',
    paragraphs: [
      'Many Lebanese weddings bring guests home from the Gulf, Europe, Africa, the Americas and Australia. A digital invitation reaches them the same minute it reaches the family next door, with no international postage and nothing lost in the mail.',
      'Guests flying in can RSVP early, so you have a real headcount for the venue, the seating plan and the caterer well before the day.',
    ],
    items: null,
  },
  {
    eyebrow: 'Every part of the day',
    heading: 'Designed around how weddings happen in Lebanon',
    paragraphs: [
      'Your invitation can carry every part of the celebration, each with its own time and map pin, so no guest ends up at the wrong place.',
    ],
    items: [
      'Ceremony: the church, mosque or civil ceremony with time and location',
      'Reception: the venue, from Beirut and Jounieh to Byblos, Batroun, Broummana, Faqra, the Chouf or the South',
      'Zaffe and entrance: let guests know when to be seated so nobody misses it',
      'Kateb Kteb and engagement: a separate invitation for the smaller family gathering if you need one',
      'Last-minute changes: update a time or venue and every guest sees the new details without reprinting a card',
    ],
  },
  {
    eyebrow: 'Accurate RSVP',
    heading: 'A real headcount, without chasing replies',
    paragraphs: [
      'Each guest or family gets a personal link, so every RSVP is recorded against the right name. You see who confirmed, how many people are coming with them, and any answers to the questions you asked.',
      'You receive an email notification with each reply, which makes the final numbers for your venue and caterer simple instead of stressful.',
    ],
    items: null,
  },
  {
    eyebrow: 'One fair price',
    heading: 'A one-time $99 in USD, for any guest list size',
    paragraphs: [
      'Invite 150 guests or 800, the price stays the same: a one-time $99 for your custom digital wedding invitation with RSVP. There are no subscriptions and no charge per guest.',
      'Want every photo your guests take on the night? Add the Guest Photo QR for a one-time $49 and collect their pictures and videos in one shared gallery.',
    ],
    items: null,
  },
];

const faqs = [
  { question: 'Do you make digital wedding invitations for couples in Lebanon?', answer: 'Yes. My Day designs custom digital wedding invitations with RSVP for couples getting married in Lebanon, and for Lebanese couples abroad whose guests are spread across several countries.' },
  { question: 'How much does a digital wedding invitation cost in Lebanon?', answer: 'A one-time $99 in USD, with unlimited guests and RSVP included. The Guest Photo QR is an optional extra for a one-time $49.' },
  { question: 'Can I send the invitation on WhatsApp?', answer: 'Yes. Your invitation is a link, so you can share it on WhatsApp, Instagram, email or by SMS. Guests open it in their browser with nothing to install.' },
  { question: 'Can the invitation be in Arabic and English?', answer: 'Yes. The wording can be in English, in Arabic, or in both, so it suits both families and every guest.' },
  { question: 'How do guests RSVP?', answer: 'Guests open their personal invitation link and confirm on the same page. Each reply is saved against their name and you get an email notification.' },
  { question: 'Can I include both the church and the reception venue?', answer: 'Yes. You can list the ceremony and the reception separately, each with its own time and a map link guests can open in Google Maps or Waze.' },
  { question: 'What if the time or venue changes?', answer: 'We update the invitation and every guest sees the new details from the same link, with no reprinting.' },
  { question: 'Do you also do engagement and Kateb Kteb invitations?', answer: 'Yes. We design digital invitations for engagements, Kateb Kteb, baptisms, birthdays and Awwal Erbene as well as weddings.' },
];

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Digital wedding invitations with RSVP in Lebanon',
  serviceType: 'Digital wedding invitation design',
  provider: { '@id': 'https://mywedding.events/#organization' },
  areaServed: { '@type': 'Country', name: 'Lebanon' },
  availableLanguage: ['English', 'Arabic'],
  url: `https://mywedding.events${PATH}`,
  description: DESCRIPTION,
  offers: [
    {
      '@type': 'Offer',
      name: 'Digital wedding invitation with RSVP',
      price: '99',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      eligibleRegion: { '@type': 'Country', name: 'Lebanon' },
    },
    {
      '@type': 'Offer',
      name: 'Guest Photo QR',
      price: '49',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      eligibleRegion: { '@type': 'Country', name: 'Lebanon' },
    },
  ],
};

export default function Page() {
  return (
    <SeoLandingPage
      path={PATH}
      breadcrumbName="Digital Wedding Invitations in Lebanon"
      eyebrow="Digital Wedding Invitations · Lebanon"
      title="Digital wedding invitations with RSVP, made for Lebanon"
      intro="A custom digital wedding invitation you share on WhatsApp, with RSVP tracking, a personal link for every guest, and maps to the church and the venue. Unlimited guests for a one-time $99."
      heroImage="/images/digital-wedding-invitation-phone-mockup.png"
      heroImageAlt="A digital wedding invitation with RSVP for a wedding in Lebanon, shown on a phone"
      highlights={highlights}
      highlightsTitle="Everything a Lebanese wedding invitation needs"
      highlightsNote="Included in your custom digital wedding invitation, a one-time $99 with unlimited guests."
      sections={sections}
      faqs={faqs}
      faqLead="Common questions from couples planning a wedding in Lebanon."
      ctaTitle="Planning a wedding in Lebanon?"
      ctaText="Send us your date, venue and style on WhatsApp and we will start your custom digital wedding invitation with RSVP, a one-time $99 for unlimited guests."
      extraJsonLd={[serviceJsonLd]}
    />
  );
}
