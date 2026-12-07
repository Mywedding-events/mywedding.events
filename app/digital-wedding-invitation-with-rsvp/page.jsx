import '../landing.css';
import SeoLandingPage from '@/components/SeoLandingPage';
import { buildPageMetadata, buildProductJsonLd, buildServiceJsonLd } from '@/lib/seo';

const PATH = '/digital-wedding-invitation-with-rsvp';
const AR_PATH = '/ar/digital-wedding-invitation-with-rsvp';
const TITLE = 'Digital Wedding Invitation with RSVP in Lebanon | My Day';
const DESCRIPTION =
  'Send a custom digital wedding invitation with RSVP on WhatsApp. Built for Lebanese brides and grooms—track guests, families & plus-ones for a one-time $99.';

export const metadata = buildPageMetadata({
  path: PATH,
  title: TITLE,
  absoluteTitle: true,
  description: DESCRIPTION,
  keywords: [
    'digital wedding invitation with RSVP',
    'digital wedding invitation with RSVP Lebanon',
    'WhatsApp wedding invitation with RSVP',
    'wedding RSVP tracking Lebanon',
    'Lebanese wedding RSVP',
    'online wedding invitation with RSVP Beirut',
    'personalized wedding RSVP links',
    'دعوة زفاف إلكترونية مع تأكيد الحضور',
  ],
  image: '/images/couple-portrait.jpeg',
  imageWidth: 1200,
  imageHeight: 1500,
  imageAlt: 'Lebanese bride and groom whose digital wedding invitation includes built-in WhatsApp RSVP tracking',
  languages: {
    'en-LB': PATH,
    'ar-LB': AR_PATH,
    'x-default': PATH,
  },
});

const highlights = [
  {
    title: 'Invitation and RSVP in one WhatsApp link',
    desc: 'Guests read your story, check the venue map, and confirm attendance on the same page',
  },
  {
    title: 'Personalized links for individuals & families',
    desc: 'Greet each guest or family by name and pre-set their exact seat count (e.g. 2 or 4 seats)',
  },
  {
    title: 'Built for 200 to 800+ Lebanese guest lists',
    desc: 'Stop chasing confirmations across family WhatsApp groups and phone calls',
  },
  {
    title: 'Ceremony, reception & meal RSVP questions',
    desc: 'Track church/mosque vs. dinner attendance, dietary requests, or diaspora arrival dates',
  },
  {
    title: 'Instant email alert after every reply',
    desc: 'Know the moment a cousin in Dubai or a friend in Beirut confirms their seat',
  },
  {
    title: 'English, Arabic & French · One-time $99',
    desc: 'Unlimited guests, zero subscriptions, and optional $49 Guest Photo QR',
  },
];

const steps = {
  eyebrow: 'How RSVP works',
  title: 'From WhatsApp send to final seating headcount in four steps',
  lead: 'Designed around how Lebanese brides, grooms, and both families actually coordinate wedding attendance.',
  items: [
    {
      title: 'Send us your wedding & RSVP questions',
      desc: 'Share your date, ceremony and reception venues, wording in English, Arabic or French, and any RSVP fields you want to collect.',
    },
    {
      title: 'Receive personalized guest & family links',
      desc: 'Every invitee or household gets a unique link carrying their name and seat allowance so replies stay clean and accurate.',
    },
    {
      title: 'Share directly on WhatsApp',
      desc: 'Send links to guests across Beirut, Mount Lebanon, the North, the South, and relatives abroad—no app download or account needed.',
    },
    {
      title: 'Track live replies & finalize your tables',
      desc: 'Every confirmation arrives by email and updates your headcount so your wedding planner, venue, and caterer get exact numbers.',
    },
  ],
};

const sections = [
  {
    eyebrow: 'Built for Lebanese weddings',
    heading: 'Why brides and grooms in Lebanon choose an invitation with built-in RSVP',
    paragraphs: [
      'Planning a wedding in Lebanon means coordinating two large families, childhood friends, colleagues, and relatives flying home from Dubai, Riyadh, Paris, London, Montreal, or Sydney. When invitations are sent as a static PDF or printed card, couples still spend the last two weeks calling guests one by one to ask who is actually coming.',
      'With a digital wedding invitation with RSVP built right in, guests tap their WhatsApp link, enjoy your custom design, music, and Google Maps or Waze pins, and confirm their attendance in seconds on the exact same screen.',
    ],
    items: null,
  },
  {
    eyebrow: 'Real Lebanese RSVP scenarios',
    heading: 'Handles family seats, plus-ones, and two-venue days effortlessly',
    paragraphs: [
      'Lebanese guest lists are rarely simple one-person invites. Our RSVP setup is tailored to real family seating needs so you never deal with awkward surprises at the entrance.',
    ],
    items: [
      'Family seat counts: address an invite to “Mr. & Mrs. Haddad & Family” and let them confirm exactly how many of their 4 reserved seats are attending',
      'Ceremony vs. reception: let guests confirm separately for the church, mosque, or Kateb Kteb and the evening dinner reception',
      'Diaspora guests: collect arrival dates or hotel notes from family traveling to Lebanon for the wedding week',
      'Dietary & seating notes: gather allergies, vegetarian meals, kids’ seats, or song requests alongside the confirmation',
    ],
  },
  {
    eyebrow: 'One fair price',
    heading: 'Invitation and RSVP together for a one-time $99',
    paragraphs: [
      'RSVP tracking, personalized guest links, custom questions, and instant email notifications are all included in the one-time $99 USD price—never an extra per-guest fee, whether your wedding has 120 guests or 700.',
      'Want every candid photo from the Zaffe and dance floor too? Add the Guest Photo QR for a one-time $49 and collect every guest’s photos and videos in one shared gallery.',
    ],
    items: null,
  },
];

const faqs = [
  {
    question: 'How does a digital wedding invitation with RSVP work on WhatsApp in Lebanon?',
    answer:
      'We build your custom wedding invitation and give you personalized links to send on WhatsApp. Guests tap their link, view your details, music, and Google Maps or Waze location, and confirm attendance right on the page with no app or login.',
  },
  {
    question: 'Can we invite whole families and limit the number of seats per link?',
    answer:
      'Yes. Personalized links can be addressed to an individual, a couple, or a full family with their reserved number of seats, keeping your seating chart and venue headcount accurate.',
  },
  {
    question: 'Can the invitation and RSVP form be in Arabic, English, or French?',
    answer:
      'Yes. We design your digital wedding invitation and RSVP prompts in English, Arabic, French, or a bilingual mix so both families and older relatives can RSVP comfortably.',
  },
  {
    question: 'Will we get notified every time a guest confirms or declines?',
    answer:
      'Yes. You receive an instant email notification for each RSVP reply, and every response is tied to the guest or family name in one organized list.',
  },
  {
    question: 'Can guests abroad in Dubai, Europe, Canada, or Australia RSVP easily?',
    answer:
      'Yes. Your WhatsApp invitation link works anywhere in the world in any mobile or desktop browser, so diaspora guests can confirm early and help you plan seating ahead of time.',
  },
  {
    question: 'Can guests update their RSVP if their plans change?',
    answer:
      'Yes. Guests can revisit their personalized link to update their attendance or guest count, keeping your numbers accurate right up to the wedding.',
  },
  {
    question: 'Is RSVP tracking an extra fee per guest?',
    answer:
      'No. Full RSVP tracking, custom questions, and unlimited guests are included in the one-time $99 USD price. The Guest Photo QR is an optional $49 add-on.',
  },
];

const serviceJsonLd = buildServiceJsonLd({
  name: 'Digital Wedding Invitation with RSVP in Lebanon',
  serviceType: 'Digital Wedding Invitation & RSVP Management',
  path: PATH,
  description: DESCRIPTION,
});

const productJsonLd = buildProductJsonLd({
  name: 'Digital Wedding Invitation with RSVP (Lebanon)',
  description: DESCRIPTION,
  path: PATH,
  image: '/images/couple-portrait.jpeg',
});

export default function Page() {
  return (
    <SeoLandingPage
      path={PATH}
      activeNav="rsvp"
      breadcrumbName="Digital Wedding Invitation with RSVP"
      eyebrow="Digital Wedding Invitation with RSVP · Lebanon"
      title="A digital wedding invitation with RSVP built for Lebanese couples"
      intro="Send a custom digital wedding invitation on WhatsApp where guests in Lebanon and abroad view your ceremony and venue maps, hear your music, and RSVP from their personalized link—all for a one-time $99."
      heroImage="/images/couple-portrait.jpeg"
      heroImageAlt="Lebanese bride and groom with a custom digital wedding invitation and built-in RSVP tracking"
      secondaryCta={{ label: 'النسخة العربية (عربي)', href: AR_PATH }}
      highlights={highlights}
      highlightsTitle="Invitation and RSVP, working seamlessly in one link"
      highlightsNote="Everything Lebanese brides and grooms need for an accurate headcount—included for a one-time $99 with unlimited guests."
      steps={steps}
      sections={sections}
      faqs={faqs}
      faqLead="Answers for Lebanese brides and grooms setting up WhatsApp wedding invitations with RSVP."
      ctaTitle="Ready for an effortless wedding RSVP?"
      ctaText="Message us on WhatsApp with your wedding date, venue, and RSVP questions. We’ll craft your custom digital wedding invitation with RSVP for a one-time $99."
      extraJsonLd={[serviceJsonLd, productJsonLd]}
    />
  );
}
