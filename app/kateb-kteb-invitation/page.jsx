import '../landing.css';
import SeoLandingPage from '@/components/SeoLandingPage';

const PATH = '/kateb-kteb-invitation';
const TITLE = 'Kateb Kteb Digital Invitation with RSVP';
const DESCRIPTION =
  'A custom digital Kateb Kteb invitation in Arabic or English, shared on WhatsApp with RSVP and a map to the venue. One-time $99, unlimited guests, made in Lebanon.';

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'Kateb Kteb invitation',
    'Katb Ktab invitation',
    'Kitab invitation Lebanon',
    'دعوة كتب كتاب',
    'digital Kateb Kteb invitation',
    'engagement invitation Lebanon',
  ],
  alternates: { canonical: PATH },
  openGraph: { url: PATH, title: TITLE, description: DESCRIPTION, locale: 'en_LB' },
};

const highlights = [
  { title: 'Arabic, English or both', desc: 'Including a verse or blessing of your choice' },
  { title: 'Shared on WhatsApp', desc: 'One link for the family group and every guest' },
  { title: 'RSVP for an accurate count', desc: 'Ideal for a smaller, closer family gathering' },
  { title: 'Venue and map', desc: 'The mosque, home or venue, one tap away' },
  { title: 'Matches your wedding invitation', desc: 'Keep one design style from Kateb Kteb to the wedding' },
  { title: 'One-time $99, unlimited guests', desc: 'No subscriptions and no per-guest fees' },
];

const sections = [
  {
    eyebrow: 'Kateb Kteb',
    heading: 'An invitation as meaningful as the day itself',
    paragraphs: [
      'The Kateb Kteb is often the most intimate part of a Lebanese wedding: close family, a blessing, and the start of a new chapter. Your invitation should feel just as personal.',
      'We design a digital Kateb Kteb invitation around your names, your wording and your colors, with an Arabic verse or blessing if you wish, and a map to the mosque, family home or venue.',
    ],
    items: null,
  },
  {
    eyebrow: 'Kateb Kteb and wedding',
    heading: 'Two occasions, one consistent design',
    paragraphs: [
      'Many couples hold the Kateb Kteb and the wedding on different days. We can design both invitations in the same style, each with its own guest list, its own RSVP and its own details.',
      'Each invitation is a one-time $99 with unlimited guests. Add the Guest Photo QR for $49 to collect every photo your guests take.',
    ],
    items: null,
  },
];

const faqs = [
  { question: 'What is a digital Kateb Kteb invitation?', answer: 'It is a custom invitation page for your Kateb Kteb that guests open from a link on their phone, with the date, the venue map, your wording and an RSVP form.' },
  { question: 'Can the invitation be written in Arabic?', answer: 'Yes. The wording can be in Arabic, English or both, and can include a verse or blessing of your choice.' },
  { question: 'How much does it cost?', answer: 'A one-time $99 with unlimited guests and RSVP included. There are no per-guest fees.' },
  { question: 'Can I send it on WhatsApp?', answer: 'Yes. The invitation is a link you can send to individual guests or share in a family WhatsApp group.' },
];

export default function Page() {
  return (
    <SeoLandingPage
      path={PATH}
      breadcrumbName="Kateb Kteb Invitation"
      eyebrow="Kateb Kteb Invitation"
      title="A digital Kateb Kteb invitation, in Arabic or English"
      intro="A custom digital invitation for your Kateb Kteb, shared on WhatsApp, with RSVP and a map to the venue. A one-time $99 with unlimited guests."
      heroImage="/images/invitation-phone-mockup.png"
      heroImageAlt="A digital Kateb Kteb invitation shown on a phone"
      highlights={highlights}
      highlightsTitle="Everything your Kateb Kteb invitation needs"
      sections={sections}
      faqs={faqs}
      ctaTitle="Planning your Kateb Kteb?"
      ctaText="Send us your date, venue and wording on WhatsApp and we will design your digital Kateb Kteb invitation with RSVP."
    />
  );
}
