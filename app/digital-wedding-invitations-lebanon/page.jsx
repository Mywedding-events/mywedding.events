import '../landing.css';
import SeoLandingPage from '@/components/SeoLandingPage';
import { buildPageMetadata, buildProductJsonLd, buildServiceJsonLd } from '@/lib/seo';

const PATH = '/digital-wedding-invitations-lebanon';
const AR_PATH = '/ar/digital-wedding-invitations-lebanon';
const TITLE = 'Digital Wedding Invitations Lebanon | WhatsApp & RSVP';
const DESCRIPTION =
  'Custom digital wedding invitations with RSVP for Lebanese brides and grooms. Share on WhatsApp in English, Arabic or French. One-time $99, unlimited guests.';

export const metadata = buildPageMetadata({
  path: PATH,
  title: TITLE,
  absoluteTitle: true,
  description: DESCRIPTION,
  keywords: [
    'digital wedding invitations Lebanon',
    'digital wedding invitation with RSVP Lebanon',
    'wedding invitations Lebanon',
    'WhatsApp wedding invitation Lebanon',
    'wedding invitation Beirut',
    'Lebanese wedding invitation',
    'online wedding invitation Lebanon',
    'e-invitation Lebanon',
    'wedding RSVP Lebanon',
    'دعوات زفاف إلكترونية لبنان',
  ],
  imageAlt: 'A custom digital wedding invitation with RSVP for couples in Lebanon shown on a phone',
  languages: {
    'en-LB': PATH,
    'ar-LB': AR_PATH,
    'x-default': PATH,
  },
});

const highlights = [
  {
    title: 'Made for sharing on WhatsApp',
    desc: 'One polished link that opens instantly in every individual chat and family group',
  },
  {
    title: 'Built-in RSVP tracking & email alerts',
    desc: 'Know who is coming—from Beirut to Montreal—without weeks of phone calls',
  },
  {
    title: 'Personal link for every guest or family',
    desc: 'Each invited household sees their own name and reserved seat count',
  },
  {
    title: 'Church, mosque & venue maps',
    desc: 'Ceremony and reception pins open directly in Google Maps or Waze',
  },
  {
    title: 'English, Arabic, French, or bilingual',
    desc: 'Crafted natively for how Lebanese families speak and celebrate',
  },
  {
    title: 'Unlimited guests, one-time $99 USD',
    desc: 'No per-guest fees, no subscriptions—plus optional $49 Guest Photo QR',
  },
];

const steps = {
  eyebrow: 'How it works in Lebanon',
  title: 'Launch your Lebanese wedding invitation in three simple steps',
  lead: 'Designed for busy brides, grooms, and wedding planners across Lebanon and the diaspora.',
  items: [
    {
      title: 'Send your wedding details on WhatsApp',
      desc: 'Share your date, ceremony and reception venues, couple photos, music, and English, Arabic, or French wording.',
    },
    {
      title: 'Approve your custom design & RSVP form',
      desc: 'We craft a mobile-first invitation with Google Maps and Waze buttons, family RSVP fields, and personalized guest links.',
    },
    {
      title: 'Share across Lebanon & abroad',
      desc: 'Send links via WhatsApp to family and friends worldwide and watch confirmed guest counts arrive automatically.',
    },
  ],
};

const sections = [
  {
    eyebrow: 'Why couples in Lebanon go digital',
    heading: 'Lebanese weddings are big. Your invitation should keep up.',
    paragraphs: [
      'A Lebanese wedding guest list rarely stops at 100 names. Between both families, friends, colleagues, and relatives abroad, printing, wrapping, and hand-delivering hundreds of cards takes weeks—and confirming attendance still turns into an exhausting round of calls.',
      'A custom digital wedding invitation keeps all the grace of bespoke stationery and moves everything onto one WhatsApp-ready link: your story, ceremony and reception maps, music, and a built-in RSVP form that records every reply for you.',
    ],
    items: null,
  },
  {
    eyebrow: 'Built for WhatsApp',
    heading: 'Send it the way everyone in Lebanon already talks',
    paragraphs: [
      'Your invitation is a clean link with a refined preview card, built specifically for WhatsApp—the app every guest in Lebanon uses daily. Send personalized links to individual guests or families in seconds.',
      'Guests tap once and the invitation opens right in their browser: no app download, no login, no account. They read the details, tap the map pin, and confirm attendance in two taps.',
    ],
    items: null,
  },
  {
    eyebrow: 'Guests in Lebanon and abroad',
    heading: 'One invitation for family in Beirut and loved ones in Dubai, Paris, or Sydney',
    paragraphs: [
      'Almost every Lebanese wedding welcomes family and friends flying home from the Gulf, Europe, Africa, North America, and Australia. A digital wedding invitation reaches them the exact minute it reaches family next door—with zero international postage.',
      'Diaspora guests can RSVP early and share arrival notes, giving you a reliable headcount for the venue, seating chart, and caterer well before wedding week.',
    ],
    items: null,
  },
  {
    eyebrow: 'Every part of the day',
    heading: 'Designed around how weddings happen across Lebanon',
    paragraphs: [
      'Your invitation can present every moment of your celebration with its own time and map pin, so every guest arrives smoothly and on time.',
    ],
    items: [
      'Ceremony: church, mosque, Kateb Kteb, or civil ceremony with exact time and Google Maps / Waze pin',
      'Reception venues across Lebanon: Beirut, Jounieh, Byblos (Jbeil), Batroun, Broummana, Faqra, Faraya, Metn, the Chouf, Zahle, North and South Lebanon',
      'Zaffe & entrance timing: let guests know when to be seated so nobody misses your grand entrance',
      'Pre-wedding celebrations: matching invitations for your engagement, Kateb Kteb, or bridal shower',
      'Live updates: adjust a timing or parking note anytime and every guest sees the update on the same link',
    ],
  },
  {
    eyebrow: 'One fair price',
    heading: 'A one-time $99 in USD, for any Lebanese guest list size',
    paragraphs: [
      'Invite 150 guests or 800, the price stays fixed: a one-time $99 USD for your custom digital wedding invitation with RSVP. There are no subscriptions and never a per-guest charge.',
      'Want every candid photo and Zaffe clip your guests capture? Add the Guest Photo QR for a one-time $49 and gather every guest’s photos and videos into one shared gallery.',
    ],
    items: null,
  },
];

const faqs = [
  {
    question: 'Do you design digital wedding invitations for Lebanese brides and grooms?',
    answer:
      'Yes. My Day creates custom digital wedding invitations with RSVP for couples marrying across Lebanon and for Lebanese couples abroad whose guests span multiple countries.',
  },
  {
    question: 'How much does a digital wedding invitation cost in Lebanon?',
    answer:
      'A flat one-time $99 in USD with unlimited guests and full RSVP tracking included. The Guest Photo QR is an optional $49 add-on.',
  },
  {
    question: 'Can we share the wedding invitation on WhatsApp?',
    answer:
      'Yes. Every invitation is a fast, mobile-first link built for WhatsApp, Instagram, SMS, or email. Guests open it directly in their browser with nothing to install.',
  },
  {
    question: 'Can the invitation be in English, Arabic, or French?',
    answer:
      'Yes. We design invitations in English, Arabic, French, or bilingual combinations to match both families and every guest.',
  },
  {
    question: 'How do guests RSVP from their phone?',
    answer:
      'Each guest or family opens their personalized link and confirms attendance on the same page. Replies record against their name and send you an instant email notification.',
  },
  {
    question: 'Can we include both the church or mosque and the reception venue?',
    answer:
      'Yes. List the ceremony and reception separately, each with its own timing and tap-to-navigate Google Maps and Waze buttons.',
  },
  {
    question: 'What if the wedding time or venue changes?',
    answer:
      'We update the live invitation page and every guest immediately sees the updated details from the same link—no reprinting required.',
  },
  {
    question: 'Do you also design engagement, Kateb Kteb, and baptism invitations?',
    answer:
      'Yes. We design digital invitations with RSVP for engagements, Kateb Kteb, baptisms, Awwal Erbene, and birthdays as well as weddings.',
  },
];

const serviceJsonLd = buildServiceJsonLd({
  name: 'Digital Wedding Invitations with RSVP in Lebanon',
  serviceType: 'Digital Wedding Invitation Design & RSVP Management',
  path: PATH,
  description: DESCRIPTION,
});

const productJsonLd = buildProductJsonLd({
  name: 'Digital Wedding Invitation with RSVP (Lebanon)',
  description: DESCRIPTION,
  path: PATH,
});

export default function Page() {
  return (
    <SeoLandingPage
      path={PATH}
      activeNav="lebanon"
      breadcrumbName="Digital Wedding Invitations in Lebanon"
      eyebrow="Digital Wedding Invitations · Lebanon"
      title="Digital wedding invitations with RSVP, made for Lebanon"
      intro="A custom digital wedding invitation for Lebanese brides and grooms—shared on WhatsApp in English, Arabic or French, with built-in RSVP tracking, personal guest links, and ceremony and venue maps for a one-time $99."
      heroImage="/images/digital-wedding-invitation-phone-mockup.png"
      heroImageAlt="A digital wedding invitation with RSVP for a wedding in Lebanon, shown on a phone"
      secondaryCta={{ label: 'النسخة العربية (عربي)', href: AR_PATH }}
      highlights={highlights}
      highlightsTitle="Everything a Lebanese wedding invitation needs"
      highlightsNote="Included in your custom digital wedding invitation, a one-time $99 USD with unlimited guests."
      steps={steps}
      sections={sections}
      faqs={faqs}
      faqLead="Common questions from brides and grooms planning a wedding in Lebanon."
      ctaTitle="Planning a wedding in Lebanon?"
      ctaText="Send us your date, venue, and style on WhatsApp and we will start your custom digital wedding invitation with RSVP—a one-time $99 for unlimited guests."
      extraJsonLd={[serviceJsonLd, productJsonLd]}
    />
  );
}
