import '../landing.css';
import SeoLandingPage from '@/components/SeoLandingPage';
import { buildPageMetadata } from '@/lib/seo';

const PATH = '/faq';
const TITLE = 'Digital Wedding Invitation & RSVP FAQ (Lebanon) | My Day';
const DESCRIPTION =
  'Answers for Lebanese brides and grooms on digital wedding invitations, WhatsApp RSVP tracking, Arabic & English wording, $99 pricing, and Guest Photo QR.';

export const metadata = buildPageMetadata({
  path: PATH,
  title: TITLE,
  absoluteTitle: true,
  description: DESCRIPTION,
  keywords: [
    'digital wedding invitation FAQ Lebanon',
    'wedding RSVP FAQ Lebanon',
    'WhatsApp wedding invitation questions',
    'Guest Photo QR FAQ',
  ],
});

const faqs = [
  {
    question: 'Do you design digital wedding invitations with RSVP in Lebanon?',
    answer:
      'Yes. My Day creates custom digital wedding invitations with built-in RSVP for Lebanese brides and grooms in Lebanon and the diaspora, shared on WhatsApp in English, Arabic, or French.',
  },
  {
    question: 'How much does a digital wedding invitation with RSVP cost?',
    answer:
      'A one-time $99 USD payment with unlimited guests, personalized links, venue maps, music, and RSVP tracking included—no subscriptions or per-guest charges.',
  },
  {
    question: 'Can we share our invitation on WhatsApp?',
    answer:
      'Yes. Your invitation is a fast mobile link that opens in any browser with no app download or login, ideal for sharing on WhatsApp, Instagram, SMS, or email.',
  },
  {
    question: 'How does RSVP tracking handle families and plus-ones?',
    answer:
      'Each guest or household receives a personalized link carrying their name and seat allowance, so every confirmed seat and custom question answer is tied accurately to the right invitee.',
  },
  {
    question: 'What occasions do you design invitations for?',
    answer:
      'Weddings, engagements, Kateb Kteb, baptisms, Awwal Erbene, bridal showers, birthdays, anniversaries, and any celebration worth gathering for.',
  },
  {
    question: 'Can we use bilingual Arabic, English, or French wording?',
    answer:
      'Yes. Every invitation is customized around your preferred language, colors, monogram, photos, music, and venue details.',
  },
  {
    question: 'How much is the Guest Photo QR add-on?',
    answer:
      'Guest Photo QR is a separate product for a one-time $49 USD. Guests scan the table QR code and upload photos and videos directly into one shared gallery with no app.',
  },
  {
    question: 'Do guests need to install an app?',
    answer:
      'No. Invitations, RSVP confirmations, maps, and Guest Photo QR uploads all open right in the phone browser.',
  },
];

const sections = [
  {
    eyebrow: 'Answers',
    heading: 'Everything Lebanese couples need to know in one place',
    paragraphs: [
      'Use this FAQ to see what is included in your $99 custom digital wedding invitation, how WhatsApp RSVP tracking works for guests in Lebanon and abroad, and how Guest Photo QR collects candid wedding photos.',
      'For full details, explore our Digital Wedding Invitation page, Digital Wedding Invitation with RSVP guide, or Lebanon Wedding Invitations page.',
    ],
    items: [
      'Digital wedding invitation ($99): bespoke design in EN/AR/FR with venue maps and music',
      'Built-in RSVP: personalized WhatsApp links, family seat counts, and instant email notifications',
      'Guest Photo QR ($49): app-free photo and video uploads from every wedding table',
    ],
  },
];

export default function FaqPage() {
  return (
    <SeoLandingPage
      path={PATH}
      breadcrumbName="FAQ"
      eyebrow="FAQ · Lebanon"
      title="Digital Wedding Invitation & RSVP FAQ"
      intro="Clear answers for Lebanese brides and grooms about custom digital wedding invitations, WhatsApp RSVP tracking, Arabic/English/French wording, pricing, and Guest Photo QR."
      heroImage="/images/digital-wedding-invitation-phone-mockup.png"
      heroImageAlt="A custom digital wedding invitation with RSVP shown on a phone"
      sections={sections}
      faqs={faqs}
    />
  );
}
