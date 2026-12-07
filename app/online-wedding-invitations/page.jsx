import '../landing.css';
import SeoLandingPage from '@/components/SeoLandingPage';
import { buildPageMetadata, buildServiceJsonLd } from '@/lib/seo';

const PATH = '/online-wedding-invitations';
const TITLE = 'Online Wedding Invitations in Lebanon & Abroad | My Day';
const DESCRIPTION =
  'Custom online wedding invitations Lebanese brides and grooms share on WhatsApp. Includes RSVP tracking, church & venue maps, music & unlimited guests ($99).';

export const metadata = buildPageMetadata({
  path: PATH,
  title: TITLE,
  absoluteTitle: true,
  description: DESCRIPTION,
  keywords: [
    'online wedding invitations Lebanon',
    'online wedding invitation with RSVP',
    'digital wedding invitations Beirut',
    'WhatsApp online wedding invitation',
    'Lebanese online wedding invite',
  ],
  image: '/images/invitation-phone-mockup.png',
  imageWidth: 1072,
  imageHeight: 1467,
  imageAlt: 'A custom online wedding invitation open on a phone browser for a wedding in Lebanon',
});

const highlights = [
  { title: 'Opens instantly on any phone', desc: 'Nothing to install—guests tap their WhatsApp link and view immediately' },
  { title: 'Made for Lebanon & the diaspora', desc: 'Reach guests in Beirut, Jounieh, Batroun, Dubai, Paris & Montreal at once' },
  { title: 'Always up to date', desc: 'Change a ceremony time or venue note without reprinting anything' },
  { title: 'Personal greeting per guest', desc: 'Each link welcomes the invited guest or family by name' },
  { title: 'RSVP & Google Maps / Waze included', desc: 'Confirm attendance and navigate straight to the venue in one place' },
  { title: 'English, Arabic & French · $99', desc: 'One-time USD pricing, unlimited guests, optional $49 Guest Photo QR' },
];

const sections = [
  {
    eyebrow: 'Why online',
    heading: 'One online link your guests in Lebanon and abroad can open anywhere',
    paragraphs: [
      'An online wedding invitation travels effortlessly across borders. There are no envelopes to hand-deliver across traffic, no international couriers for family abroad, and no app to download—just a polished link that opens immediately on any phone.',
      'Inside one elegant page, guests read your story, check the ceremony and reception schedule, open Google Maps or Waze, listen to your chosen track, and submit their RSVP.',
    ],
    items: null,
  },
  {
    eyebrow: 'Polished, not generic',
    heading: 'A custom wedding design, never a generic template',
    paragraphs: [
      'DIY online invitation builders often look cramped and identical. My Day crafts every online wedding invitation around your wedding colors, monogram, photos, and English, Arabic, or French wording so it feels unmistakably yours.',
      'The result is a refined editorial experience that honors the tone of a Lebanese wedding celebration.',
    ],
    items: null,
  },
  {
    eyebrow: 'One fair price',
    heading: 'Unlimited guests for a one-time $99',
    paragraphs: [
      'Invite 100 guests or 700—the price never moves and there are no subscriptions. RSVP tracking is included, and the Guest Photo QR can be added for a one-time $49.',
      'Message us on WhatsApp with your wedding date and venue to begin.',
    ],
    items: null,
  },
];

const faqs = [
  {
    question: 'How do guests open an online wedding invitation?',
    answer: 'Share each guest’s personalized link via WhatsApp, SMS, or email. Guests tap it and the invitation opens right in their browser—no app or sign-in required.',
  },
  {
    question: 'Can we update wedding details after sending the link?',
    answer: 'Yes. If a time, venue detail, or note changes, we update the live page and every guest sees the new details from the same link.',
  },
  {
    question: 'Can our online invitation be in Arabic, English, or French?',
    answer: 'Yes. We design online wedding invitations in English, Arabic, French, or bilingual layouts tailored to Lebanese families.',
  },
  {
    question: 'Is RSVP tracking included?',
    answer: 'Yes. Built-in RSVP management, custom questions, and email alerts are included in the one-time $99 price.',
  },
  {
    question: 'How much does it cost?',
    answer: 'A one-time $99 USD with unlimited guests and no per-guest fees. Guest Photo QR is an optional $49 add-on.',
  },
];

const serviceJsonLd = buildServiceJsonLd({
  name: 'Online Wedding Invitations in Lebanon',
  path: PATH,
  description: DESCRIPTION,
});

export default function Page() {
  return (
    <SeoLandingPage
      path={PATH}
      activeNav="invitation"
      breadcrumbName="Online Wedding Invitations"
      eyebrow="Online Wedding Invitations · Lebanon"
      title="Online wedding invitations that feel personal"
      intro="Send a custom online wedding invitation guests in Lebanon and abroad can open on WhatsApp, with built-in RSVP tracking, ceremony and reception maps, and music for a one-time $99."
      heroImage="/images/invitation-phone-mockup.png"
      heroImageAlt="An online wedding invitation open in a phone browser with the couple’s details"
      secondaryCta={{ label: 'Invitation with RSVP', href: '/digital-wedding-invitation-with-rsvp' }}
      highlights={highlights}
      highlightsTitle="Why Lebanese couples send their wedding invitation online"
      sections={sections}
      faqs={faqs}
      extraJsonLd={[serviceJsonLd]}
    />
  );
}
