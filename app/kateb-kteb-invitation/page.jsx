import '../landing.css';
import SeoLandingPage from '@/components/SeoLandingPage';
import { buildPageMetadata, buildServiceJsonLd } from '@/lib/seo';

const PATH = '/kateb-kteb-invitation';
const TITLE = 'Kateb Kteb Digital Invitation with RSVP Lebanon | My Day';
const DESCRIPTION =
  'Custom digital Kateb Kteb invitation in Arabic, English or French for couples in Lebanon. Share on WhatsApp with RSVP & venue map. One-time $99.';

export const metadata = buildPageMetadata({
  path: PATH,
  title: TITLE,
  absoluteTitle: true,
  description: DESCRIPTION,
  keywords: [
    'Kateb Kteb invitation',
    'Katb Ktab invitation',
    'Kitab invitation Lebanon',
    'دعوة كتب كتاب إلكترونية',
    'digital Kateb Kteb invitation with RSVP',
    'engagement invitation Lebanon',
  ],
  image: '/images/invitation-phone-mockup.png',
  imageWidth: 1072,
  imageHeight: 1467,
  imageAlt: 'A custom digital Kateb Kteb invitation with RSVP shown on a phone',
});

const highlights = [
  { title: 'Arabic, English, French, or bilingual', desc: 'Including a Quranic verse or family blessing of your choice' },
  { title: 'Shared effortlessly on WhatsApp', desc: 'One link for individual relatives and the family group' },
  { title: 'Built-in RSVP for accurate seating', desc: 'Ideal for intimate family gatherings and dinner receptions' },
  { title: 'Mosque, home, or venue map pin', desc: 'Opens directly in Google Maps or Waze with one tap' },
  { title: 'Matches your wedding invitation', desc: 'Keep one cohesive visual style from Kateb Kteb to the wedding' },
  { title: 'One-time $99 · unlimited guests', desc: 'No subscriptions and no per-guest fees' },
];

const sections = [
  {
    eyebrow: 'Kateb Kteb',
    heading: 'An invitation as meaningful as the day itself',
    paragraphs: [
      'The Kateb Kteb is one of the most cherished moments in a Lebanese wedding journey: close family, a blessing, and the beginning of your life together. Your invitation should carry that same warmth and poise.',
      'We design a custom digital Kateb Kteb invitation around your names, colors, and preferred Arabic, English, or French wording—complete with a verse or blessing, built-in RSVP, and a map pin to the mosque, home, or venue.',
    ],
    items: null,
  },
  {
    eyebrow: 'Kateb Kteb and wedding',
    heading: 'Two celebrations, one cohesive design',
    paragraphs: [
      'Many Lebanese brides and grooms host their Kateb Kteb and wedding reception on separate dates. We can design both invitations in a matching palette, each with its own guest list, RSVP tracking, and venue map.',
      'Each invitation is a one-time $99 USD with unlimited guests. Add the Guest Photo QR for $49 to gather every candid photo your family captures.',
    ],
    items: null,
  },
];

const faqs = [
  {
    question: 'What is a digital Kateb Kteb invitation?',
    answer:
      'It is a custom invitation webpage guests open from a WhatsApp link on their phone, featuring your wording, date, Google Maps or Waze location, and built-in RSVP form.',
  },
  {
    question: 'Can the Kateb Kteb invitation be written in Arabic?',
    answer:
      'Yes. We design invitations in Arabic, English, French, or bilingual layouts, and can include any verse or blessing you prefer.',
  },
  {
    question: 'How much does it cost?',
    answer: 'A one-time $99 USD with unlimited guests and full RSVP tracking included.',
  },
  {
    question: 'Can we share it on WhatsApp?',
    answer:
      'Yes. Send personalized links to individual guests or share in family WhatsApp chats—nothing to download.',
  },
];

const serviceJsonLd = buildServiceJsonLd({
  name: 'Digital Kateb Kteb Invitation with RSVP in Lebanon',
  path: PATH,
  description: DESCRIPTION,
});

export default function Page() {
  return (
    <SeoLandingPage
      path={PATH}
      activeNav="lebanon"
      breadcrumbName="Kateb Kteb Invitation"
      eyebrow="Kateb Kteb Invitation · Lebanon"
      title="A digital Kateb Kteb invitation with RSVP, in Arabic or English"
      intro="A custom digital invitation for your Kateb Kteb in Lebanon, shared on WhatsApp with built-in RSVP and a Google Maps or Waze pin to the venue—one-time $99 for unlimited guests."
      heroImage="/images/invitation-phone-mockup.png"
      heroImageAlt="A digital Kateb Kteb invitation with RSVP shown on a phone"
      highlights={highlights}
      highlightsTitle="Everything your Kateb Kteb invitation needs"
      sections={sections}
      faqs={faqs}
      ctaTitle="Planning your Kateb Kteb?"
      ctaText="Send us your date, venue, and wording on WhatsApp and we will design your digital Kateb Kteb invitation with RSVP."
      extraJsonLd={[serviceJsonLd]}
    />
  );
}
