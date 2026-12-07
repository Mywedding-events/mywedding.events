import '../landing.css';
import SeoLandingPage from '@/components/SeoLandingPage';
import { buildPageMetadata, buildServiceJsonLd } from '@/lib/seo';

const PATH = '/custom-wedding-invitation-website';
const TITLE = 'Custom Wedding Invitation Website for Lebanon | My Day';
const DESCRIPTION =
  'A bespoke wedding invitation website for Lebanese brides and grooms—story, ceremony & venue maps, music, and built-in RSVP tracking for a one-time $99.';

export const metadata = buildPageMetadata({
  path: PATH,
  title: TITLE,
  absoluteTitle: true,
  description: DESCRIPTION,
  keywords: [
    'custom wedding invitation website Lebanon',
    'wedding website Lebanon',
    'custom digital wedding invitation with RSVP',
    'Lebanese wedding website',
    'bespoke wedding invitation website Beirut',
  ],
  image: '/images/hero-couple.png',
  imageWidth: 1200,
  imageHeight: 1500,
  imageAlt: 'A couple whose Lebanese wedding details and RSVP live on one custom wedding invitation website',
});

const highlights = [
  { title: 'Your love story & full wedding timeline', desc: 'Share your engagement photos, ceremony time, Zaffe, and reception flow' },
  { title: 'Separate ceremony & venue maps', desc: 'Tap-to-navigate Google Maps & Waze links for every stop of the day' },
  { title: 'Bespoke design—never a stock template', desc: 'Crafted around your colors, monogram, fonts, and chosen song' },
  { title: 'RSVP built right into the website', desc: 'Guests confirm seats, plus-ones, and notes without leaving the page' },
  { title: 'Personal link for every guest or family', desc: 'Named greetings for guests in Lebanon and relatives abroad' },
  { title: 'English, Arabic & French · $99', desc: 'One-time payment, unlimited guests, optional $49 Guest Photo QR' },
];

const sections = [
  {
    eyebrow: 'More than a card',
    heading: 'One wedding website that holds your whole Lebanese celebration',
    paragraphs: [
      'A custom wedding invitation website gives every part of your wedding weekend a refined home: your story, ceremony and reception locations across Lebanon, dress code, hotel notes for guests flying in from abroad, music, and a seamless RSVP form.',
      'Instead of answering the same WhatsApp questions about timing, valet parking, or venue directions fifty times, you send one link that handles it all gracefully.',
    ],
    items: null,
  },
  {
    eyebrow: 'Truly custom',
    heading: 'Designed for your wedding—not a drag-and-drop builder',
    paragraphs: [
      'Free website builders leave couples wrestling with clunky layouts and generic themes. We design and assemble your wedding invitation website around your palette, typography, couple photos, and English, Arabic, or French wording.',
      'Everything reads cleanly on phones first—because 95% of guests in Lebanon open their invitation straight from WhatsApp.',
    ],
    items: null,
  },
  {
    eyebrow: 'One fair price',
    heading: 'Your custom wedding website for a one-time $99',
    paragraphs: [
      'Custom design, RSVP management, venue maps, music, and personalized links for unlimited guests are all included in one $99 USD payment. Add Guest Photo QR for $49 to gather every guest photo in one gallery.',
      'Message us on WhatsApp with your wedding date and style direction to begin.',
    ],
    items: null,
  },
];

const faqs = [
  {
    question: 'What can our custom wedding invitation website include?',
    answer: 'Your story, photos, ceremony and reception schedules, Google Maps and Waze links, dress code, travel notes for diaspora guests, background music, and built-in RSVP tracking.',
  },
  {
    question: 'Can it handle separate ceremony and reception venues in Lebanon?',
    answer: 'Yes. Show both the church, mosque, or Kateb Kteb and the reception venue with individual timings and map buttons.',
  },
  {
    question: 'Is the website designed for Arabic, English, or French?',
    answer: 'Yes. We design custom wedding websites in English, Arabic, French, or bilingual editions.',
  },
  {
    question: 'Do guests need an app or password to RSVP?',
    answer: 'No. Your website opens directly in any mobile or desktop browser from a WhatsApp link.',
  },
  {
    question: 'How much does a custom wedding invitation website cost?',
    answer: 'A one-time $99 USD with unlimited guests and RSVP included. Guest Photo QR is an optional $49 add-on.',
  },
];

const serviceJsonLd = buildServiceJsonLd({
  name: 'Custom Wedding Invitation Website in Lebanon',
  path: PATH,
  description: DESCRIPTION,
});

export default function Page() {
  return (
    <SeoLandingPage
      path={PATH}
      activeNav="invitation"
      breadcrumbName="Custom Wedding Invitation Website"
      eyebrow="Custom Wedding Invitation Website · Lebanon"
      title="A custom wedding invitation website built around your story"
      intro="Share your ceremony details, reception map, RSVP form, personalized guest links, and music inside one elegant wedding invitation website—crafted for Lebanese couples for a one-time $99."
      heroImage="/images/hero-couple.png"
      heroImageAlt="A couple whose wedding details live on one custom wedding invitation website"
      secondaryCta={{ label: 'Invitation with RSVP', href: '/digital-wedding-invitation-with-rsvp' }}
      highlights={highlights}
      highlightsTitle="One website for every part of your wedding day"
      sections={sections}
      faqs={faqs}
      extraJsonLd={[serviceJsonLd]}
    />
  );
}
