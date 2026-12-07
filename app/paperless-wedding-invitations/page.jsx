import '../landing.css';
import SeoLandingPage from '@/components/SeoLandingPage';
import { buildPageMetadata, buildServiceJsonLd } from '@/lib/seo';

const PATH = '/paperless-wedding-invitations';
const TITLE = 'Paperless Wedding Invitations in Lebanon | My Day';
const DESCRIPTION =
  'Skip printing 400+ cards in Lebanon. Send a custom paperless wedding invitation with RSVP on WhatsApp in English, Arabic or French for a one-time $99.';

export const metadata = buildPageMetadata({
  path: PATH,
  title: TITLE,
  absoluteTitle: true,
  description: DESCRIPTION,
  keywords: [
    'paperless wedding invitations Lebanon',
    'eco friendly wedding invitations Lebanon',
    'digital wedding invitations Lebanon',
    'paperless wedding invitation with RSVP',
    'WhatsApp paperless wedding invite',
  ],
  image: '/images/santorini-wedding-couple-portrait.png',
  imageWidth: 1080,
  imageHeight: 1350,
  imageAlt: 'Bride and groom celebrating with paperless digital wedding invitations and RSVP',
});

const highlights = [
  { title: 'No printing bills or weeks of proofs', desc: 'Save hundreds of dollars compared to printing 300–600 cards in Lebanon' },
  { title: 'Deliver on WhatsApp in minutes', desc: 'No driving across Beirut and Mount Lebanon to hand-deliver boxes' },
  { title: 'Update details anytime', desc: 'Adjust a ceremony time or venue note without reprinting a single card' },
  { title: 'Thoughtful & zero-waste', desc: 'No stacks of unused paper cards or discarded envelopes' },
  { title: 'RSVP & venue maps built in', desc: 'Google Maps, Waze, music, and confirmations without insert cards' },
  { title: 'One-time $99 · unlimited guests', desc: 'Add Guest Photo QR for $49 to collect every wedding photo' },
];

const sections = [
  {
    eyebrow: 'Why go paperless in Lebanon',
    heading: 'All the elegance of luxury stationery, none of the print run',
    paragraphs: [
      'Traditional Lebanese wedding card suites mean weeks of proofs, high per-card printing fees, and countless evenings hand-delivering invitations—only for guests to still ask for the venue pin on WhatsApp the morning of the wedding.',
      'A custom paperless wedding invitation keeps the refined design and personal warmth while giving every guest instant access to the schedule, map pins, and RSVP form right on their phone.',
    ],
    items: null,
  },
  {
    eyebrow: 'Flexible & waste-free',
    heading: 'Add last-minute guests or update timings without stress',
    paragraphs: [
      'Going paperless means never ordering 50 extra cards “just in case.” When a last-minute cousin flies into Beirut or a friend confirms late, inviting them is as simple as sending their personalized link on WhatsApp.',
      'And if you still want a handful of keepsake cards for parents and grandparents, you can pair a few printed keepsakes with your paperless WhatsApp invitation for the rest of the guest list.',
    ],
    items: null,
  },
  {
    eyebrow: 'One fair price',
    heading: 'One-time $99 USD for unlimited guests',
    paragraphs: [
      'There is no per-guest charge and no subscription. Invite as many guests as your Lebanese wedding calls for at one flat price, with RSVP included and Guest Photo QR available for $49.',
      'Message us on WhatsApp with your wedding date and venue to start your paperless invitation.',
    ],
    items: null,
  },
];

const faqs = [
  {
    question: 'Does a paperless wedding invitation still feel formal enough for a Lebanese wedding?',
    answer: 'Yes. Every invitation is custom-designed with editorial typography, your wedding colors, monogram, music, and formal English, Arabic, or French wording—many guests keep the link open as a keepsake.',
  },
  {
    question: 'How do we send a paperless wedding invitation to guests?',
    answer: 'Share each guest or family’s personalized link via WhatsApp, SMS, or email. Guests open it directly in their browser with no app required.',
  },
  {
    question: 'Can we still add guests close to the wedding date?',
    answer: 'Yes. Adding a new guest takes seconds—no reprinting or extra fees.',
  },
  {
    question: 'Is RSVP tracking included?',
    answer: 'Yes. Built-in RSVP management, custom questions, and email alerts are included in the one-time $99 price.',
  },
  {
    question: 'How much does it cost?',
    answer: 'A one-time $99 USD for unlimited guests. Guest Photo QR is an optional $49 add-on.',
  },
];

const serviceJsonLd = buildServiceJsonLd({
  name: 'Paperless Wedding Invitations in Lebanon',
  path: PATH,
  description: DESCRIPTION,
});

export default function Page() {
  return (
    <SeoLandingPage
      path={PATH}
      activeNav="invitation"
      breadcrumbName="Paperless Wedding Invitations"
      eyebrow="Paperless Wedding Invitations · Lebanon"
      title="Paperless wedding invitations with less waste and full control"
      intro="Skip printing bills and hand-delivery stress in Lebanon with a custom paperless wedding invitation on WhatsApp—complete with RSVP tracking, venue maps, and music for a one-time $99."
      heroImage="/images/santorini-wedding-couple-portrait.png"
      heroImageAlt="A couple celebrating their wedding with paperless digital invitations"
      secondaryCta={{ label: 'Digital invitations in Lebanon', href: '/digital-wedding-invitations-lebanon' }}
      highlights={highlights}
      highlightsTitle="Why Lebanese brides and grooms choose to go paperless"
      sections={sections}
      faqs={faqs}
      extraJsonLd={[serviceJsonLd]}
    />
  );
}
