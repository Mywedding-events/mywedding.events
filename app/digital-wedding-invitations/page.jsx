import '../landing.css';
import SeoLandingPage from '@/components/SeoLandingPage';
import { buildPageMetadata, buildProductJsonLd, buildServiceJsonLd } from '@/lib/seo';

const PATH = '/digital-wedding-invitations';
const TITLE = 'Digital Wedding Invitations for Lebanese Couples | My Day';
const DESCRIPTION =
  'Elegant digital wedding invitations for Lebanese brides and grooms. Share on WhatsApp in English, Arabic or French with RSVP, venue maps & unlimited guests.';

export const metadata = buildPageMetadata({
  path: PATH,
  title: TITLE,
  absoluteTitle: true,
  description: DESCRIPTION,
  keywords: [
    'digital wedding invitations',
    'digital wedding invitations Lebanon',
    'digital wedding invitation with RSVP',
    'Lebanese digital wedding invitations',
    'WhatsApp wedding invitations Lebanon',
    'electronic wedding invitations Beirut',
    'Arabic English wedding invitations',
    'دعوات زفاف إلكترونية',
  ],
  imageAlt: 'Elegant custom digital wedding invitation with RSVP and venue map displayed on a phone',
});

const highlights = [
  {
    title: 'Bespoke design for your wedding style',
    desc: 'Custom colors, monogram, typography, engagement photos, and your chosen song',
  },
  {
    title: 'Built-in RSVP management',
    desc: 'Track every confirmed guest, family seat count, and plus-one in one dashboard',
  },
  {
    title: 'WhatsApp-first sharing in Lebanon & abroad',
    desc: 'Reach family in Beirut and loved ones in Dubai, Paris, Montreal, or Sydney in seconds',
  },
  {
    title: 'English, Arabic, or French wording',
    desc: 'Designed natively for trilingual Lebanese families and bilingual invitations',
  },
  {
    title: 'Tap-to-navigate ceremony & reception maps',
    desc: 'Direct Google Maps and Waze pins for church, mosque, and reception venue',
  },
  {
    title: 'Unlimited guests for a one-time $99',
    desc: 'No printing bills, no per-card costs—plus optional $49 Guest Photo QR',
  },
];

const comparison = {
  eyebrow: 'Digital vs. printed in Lebanon',
  title: 'Why Lebanese brides and grooms are switching to digital wedding invitations',
  lead: 'Compare a custom $99 digital wedding invitation with RSVP against a traditional 350–500 card print run in Lebanon.',
  columns: ['What matters', 'My Day Digital Invitation ($99)', 'Traditional Printed Cards'],
  rows: [
    {
      label: 'Total cost for 400 guests',
      digital: 'One-time $99 USD for unlimited guests',
      printed: '$600 – $2,000+ for design, printing, envelopes & calligraphy',
    },
    {
      label: 'RSVP tracking',
      digital: 'Built-in RSVP form per guest with instant email alerts',
      printed: 'Manual phone calls and scattered WhatsApp messages',
    },
    {
      label: 'Reaching guests abroad',
      digital: 'Instant WhatsApp delivery to Gulf, Europe, Americas & Australia',
      printed: 'Expensive courier fees or screenshots of a printed card',
    },
    {
      label: 'Venue directions',
      digital: 'One-tap Google Maps & Waze pins for ceremony and reception',
      printed: 'Written addresses guests still have to type manually',
    },
    {
      label: 'Time or venue updates',
      digital: 'Updated live on the same link in minutes—zero reprinting',
      printed: 'Requires reprinting or messaging every guest individually',
    },
  ],
};

const sections = [
  {
    eyebrow: 'Modern Lebanese elegance',
    heading: 'A wedding invitation that feels bespoke—and actually helps you plan',
    paragraphs: [
      'A printed card looks lovely on a table, yet for a Lebanese wedding with hundreds of guests, printing, assembling, and hand-delivering every box takes weeks—and still leaves you chasing RSVPs by phone.',
      'Our digital wedding invitations preserve the luxury stationery aesthetic Lebanese couples love—refined typography, monogram, couple portrait, and curated music—while adding effortless WhatsApp sharing, tap-to-navigate maps, and accurate RSVP tracking.',
    ],
    items: null,
  },
  {
    eyebrow: 'Tailored to your celebration',
    heading: 'Every moment from church or Kateb Kteb to the Zaffe and after-party',
    paragraphs: [
      'Whether you are hosting a coastal sunset wedding in Batroun or Byblos, a mountain evening in Broummana, Faqra, or the Chouf, or a ballroom reception in Beirut or Jounieh, your invitation organizes the entire day clearly.',
      'You can also keep a matching design system for your engagement, Kateb Kteb, bridal shower, or next-day brunch—each with its own guest list and RSVP.',
    ],
    items: null,
  },
  {
    eyebrow: 'One fair price',
    heading: 'Everything included for a one-time $99 USD',
    paragraphs: [
      'There are no monthly subscriptions and no per-guest charges. Invite 150 guests or 800, your custom digital wedding invitation with RSVP stays a one-time $99.',
      'Pair it with our $49 Guest Photo QR on your reception tables so every candid video and photo taken by your guests lands in one shared album automatically.',
    ],
    items: null,
  },
];

const faqs = [
  {
    question: 'What is included in a digital wedding invitation from My Day?',
    answer:
      'Your one-time $99 package includes bespoke design, English/Arabic/French wording, ceremony and reception Google Maps/Waze pins, background music, personalized guest links, unlimited invitees, and full RSVP management with email notifications.',
  },
  {
    question: 'Can we share our digital wedding invitation on WhatsApp?',
    answer:
      'Yes. Your invitation opens cleanly from a WhatsApp link with a rich preview card. Guests tap once and view everything in their phone browser—no app download or login.',
  },
  {
    question: 'How much do digital wedding invitations cost in Lebanon compared to printed cards?',
    answer:
      'Printing 300 to 500 luxury wedding cards in Lebanon often costs hundreds to thousands of dollars. My Day charges a flat one-time $99 USD for unlimited guests, including RSVP tracking.',
  },
  {
    question: 'Can we match our wedding theme, colors, and monogram?',
    answer:
      'Yes. Every invitation is custom-designed around your wedding palette, typography, monogram, couple photos, and music—never a generic template.',
  },
  {
    question: 'Can we send a bilingual Arabic and English (or French) wedding invitation?',
    answer:
      'Yes. We regularly craft English, Arabic, French, and bilingual digital wedding invitations for Lebanese brides and grooms.',
  },
  {
    question: 'How do we get started?',
    answer:
      'Message My Day on WhatsApp with your wedding date, venue, and style inspiration. We guide you step by step from concept to live guest links.',
  },
];

const serviceJsonLd = buildServiceJsonLd({
  name: 'Digital Wedding Invitations for Lebanese Brides and Grooms',
  path: PATH,
  description: DESCRIPTION,
});

const productJsonLd = buildProductJsonLd({
  name: 'Custom Digital Wedding Invitation with RSVP',
  description: DESCRIPTION,
  path: PATH,
});

export default function Page() {
  return (
    <SeoLandingPage
      path={PATH}
      activeNav="invitation"
      breadcrumbName="Digital Wedding Invitations"
      eyebrow="Digital Wedding Invitations · Lebanon"
      title="Digital wedding invitations crafted for Lebanese brides and grooms"
      intro="Send an editorial digital wedding invitation on WhatsApp with built-in RSVP, personalized guest links, ceremony and reception maps, and music—one-time $99 for unlimited guests."
      heroImage="/images/digital-wedding-invitation-phone-mockup.png"
      heroImageAlt="Custom digital wedding invitation with RSVP and venue map displayed on a smartphone"
      secondaryCta={{ label: 'Explore RSVP features', href: '/digital-wedding-invitation-with-rsvp' }}
      highlights={highlights}
      highlightsTitle="Everything a modern Lebanese wedding invitation should do"
      comparison={comparison}
      sections={sections}
      faqs={faqs}
      faqLead="Common questions from Lebanese brides and grooms choosing digital wedding invitations."
      ctaTitle="Ready to design your digital wedding invitation?"
      ctaText="Tell us your wedding date, venue, and style on WhatsApp and we’ll create your custom digital wedding invitation with RSVP for a one-time $99."
      extraJsonLd={[serviceJsonLd, productJsonLd]}
    />
  );
}
