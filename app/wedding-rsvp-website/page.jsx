import '../landing.css';
import SeoLandingPage from '@/components/SeoLandingPage';
import { buildPageMetadata, buildServiceJsonLd } from '@/lib/seo';

const PATH = '/wedding-rsvp-website';
const TITLE = 'Wedding RSVP Website for Couples in Lebanon | My Day';
const DESCRIPTION =
  'Track wedding RSVPs effortlessly in Lebanon and abroad. Personal WhatsApp links, family seat counts, meal notes & instant email alerts for a one-time $99.';

export const metadata = buildPageMetadata({
  path: PATH,
  title: TITLE,
  absoluteTitle: true,
  description: DESCRIPTION,
  keywords: [
    'wedding RSVP website Lebanon',
    'digital wedding invitation with RSVP',
    'WhatsApp wedding RSVP Lebanon',
    'wedding guest headcount tracker Lebanon',
    'Lebanese wedding RSVP site',
    'online wedding RSVP Beirut',
  ],
  image: '/images/invitation-phone-new.png',
  imageWidth: 1072,
  imageHeight: 1467,
  imageAlt: 'A wedding RSVP website displayed on a smartphone for couples in Lebanon',
});

const highlights = [
  { title: 'Live yes / no headcount in one place', desc: 'Watch confirmed seats update as Lebanese & diaspora guests reply' },
  { title: 'Family seat counts & plus-ones', desc: 'Assign exact seats per household so seating charts stay stress-free' },
  { title: 'Custom RSVP questions', desc: 'Ask about ceremony vs. dinner, dietary needs, or travel dates' },
  { title: 'Email alert after every reply', desc: 'Get notified the moment each guest or family responds' },
  { title: 'Personal WhatsApp link per guest', desc: 'Replies tie automatically to the right name without logins' },
  { title: 'Included in your $99 invitation', desc: 'No monthly software fees and no per-guest RSVP charges' },
];

const sections = [
  {
    eyebrow: 'The problem',
    heading: 'Chasing 300+ RSVPs across WhatsApp chats and phone calls is exhausting',
    paragraphs: [
      'Most brides and grooms in Lebanon end up tracking wedding RSVPs across family WhatsApp groups, voice notes, a messy spreadsheet, and last-minute calls from parents—and still guess final table counts the week of the wedding.',
      'A dedicated wedding RSVP website pulls every reply into one clean list, so your headcount for the venue, wedding planner, and caterer is always accurate.',
    ],
    items: null,
  },
  {
    eyebrow: 'How RSVP works',
    heading: 'Each guest or family gets a link; you get a clear headcount',
    paragraphs: [
      'Your RSVP form lives inside your custom digital wedding invitation in English, Arabic, or French. Each guest taps their WhatsApp link, confirms attendance, indicates how many family members or plus-ones are coming, and answers any questions you set.',
      'Every response saves against their name and sends you an email notification—no separate tool, no app download, and no replies slipping through the cracks.',
    ],
    items: null,
  },
  {
    eyebrow: 'One fair price',
    heading: 'RSVP tracking is included—never a paid add-on',
    paragraphs: [
      'Full RSVP management, personalized links, custom questions, and email notifications are included with your one-time $99 digital wedding invitation for unlimited guests.',
      'Message us on WhatsApp with your wedding details and the questions you want to ask, and we will build your RSVP flow.',
    ],
    items: null,
  },
];

const faqs = [
  {
    question: 'Can guests in Lebanon and abroad RSVP directly from WhatsApp?',
    answer:
      'Yes. Share each personalized link on WhatsApp and guests anywhere—in Beirut, across Lebanon, or abroad—tap once to open the invitation and confirm in their browser.',
  },
  {
    question: 'Can we set how many seats a family or couple is invited for?',
    answer:
      'Yes. Each personalized link can specify the invited household name and seat count so you always know exact attendance per family.',
  },
  {
    question: 'Do guests need to download an app or create an account?',
    answer: 'No. The RSVP website opens cleanly in Safari, Chrome, or any mobile browser with zero sign-up.',
  },
  {
    question: 'Can the RSVP form be in Arabic, English, or French?',
    answer: 'Yes. We write your invitation and RSVP questions in English, Arabic, French, or a bilingual layout.',
  },
  {
    question: 'Will I be notified when someone replies?',
    answer: 'Yes. You receive an email notification after each RSVP, and every response stays organized by guest.',
  },
  {
    question: 'Is RSVP an extra cost on top of the digital invitation?',
    answer: 'No. RSVP management is included in the one-time $99 USD digital invitation with unlimited guests.',
  },
];

const serviceJsonLd = buildServiceJsonLd({
  name: 'Wedding RSVP Website for Couples in Lebanon',
  serviceType: 'Wedding RSVP Management',
  path: PATH,
  description: DESCRIPTION,
});

export default function Page() {
  return (
    <SeoLandingPage
      path={PATH}
      activeNav="rsvp"
      breadcrumbName="Wedding RSVP Website"
      eyebrow="Wedding RSVP Website · Lebanon"
      title="A wedding RSVP website built for Lebanese guest lists"
      intro="Collect confirmations, family seat counts, and plus-one details through a custom digital wedding invitation shared on WhatsApp—giving you a headcount you can trust."
      heroImage="/images/invitation-phone-new.png"
      heroImageAlt="A wedding RSVP website open on a phone showing guest reply and plus-one options"
      secondaryCta={{ label: 'Digital invitation with RSVP', href: '/digital-wedding-invitation-with-rsvp' }}
      highlights={highlights}
      highlightsTitle="Everything you need to manage wedding replies"
      sections={sections}
      faqs={faqs}
      faqLead="RSVP management, personalized links, and email alerts are all included in your $99 custom digital wedding invitation."
      ctaText="Tell us the questions you want to ask your wedding guests on WhatsApp and we’ll build your RSVP website into a custom digital invitation for a one-time $99."
      extraJsonLd={[serviceJsonLd]}
    />
  );
}
