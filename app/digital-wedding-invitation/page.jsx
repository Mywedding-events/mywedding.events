import './invitation.css';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  WHATSAPP_URL,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildHowToJsonLd,
  buildPageMetadata,
  buildProductJsonLd,
  buildServiceJsonLd,
  buildWebPageJsonLd,
} from '@/lib/seo';

const PATH = '/digital-wedding-invitation';
const TITLE = 'Digital Wedding Invitation with RSVP Lebanon ($99) | My Day';
const DESCRIPTION =
  'Custom digital wedding invitation with RSVP for Lebanese brides and grooms. Share on WhatsApp with personal links, venue maps & music. One-time $99.';

export const metadata = buildPageMetadata({
  path: PATH,
  title: TITLE,
  absoluteTitle: true,
  description: DESCRIPTION,
  keywords: [
    'digital wedding invitation Lebanon',
    'digital wedding invitation with RSVP',
    'digital wedding invitations Lebanon',
    'WhatsApp wedding invitation Lebanon',
    'Lebanese wedding invitation',
    'custom digital wedding invitation Beirut',
    'online wedding invitation with RSVP',
    'Kateb Kteb digital invitation',
    'دعوة زفاف إلكترونية لبنان',
  ],
  imageAlt: 'A custom digital wedding invitation with RSVP shown on a phone for couples in Lebanon',
});

const howSteps = [
  {
    title: 'Share your wedding details on WhatsApp',
    desc: 'Send your date, ceremony and reception venues, colors, photos, song, and preferred wording in English, Arabic, or French.',
  },
  {
    title: 'Review your custom invitation design',
    desc: 'We design a bespoke mobile-first invitation with Google Maps and Waze pins, music, and built-in RSVP questions tailored to your guest list.',
  },
  {
    title: 'Send on WhatsApp & track every RSVP',
    desc: 'Share personalized links with guests across Lebanon and the diaspora. Each confirmed guest or family updates your headcount automatically.',
  },
];

const invitationFaqs = [
  {
    question: 'Do you design digital wedding invitations for Lebanese brides and grooms?',
    answer:
      'Yes. My Day creates custom digital wedding invitations with RSVP for couples marrying across Lebanon—Beirut, Jounieh, Byblos, Batroun, Broummana, Faqra, the Chouf, Zahle, North and South Lebanon—and for Lebanese couples abroad.',
  },
  {
    question: 'How much does a digital wedding invitation with RSVP cost?',
    answer:
      'A one-time $99 in USD. There are no subscriptions and no per-guest charges, whether you invite 100 guests or 800.',
  },
  {
    question: 'Can we write the invitation in English, Arabic, or French?',
    answer:
      'Yes. We design invitations in English, Arabic, French, or bilingual combinations so every branch of both families feels welcomed.',
  },
  {
    question: 'How do guests receive and RSVP on WhatsApp?',
    answer:
      'You share each guest or family’s personalized link on WhatsApp. They tap it to open the invitation in their browser—no app or login—view the venue map, and RSVP in seconds.',
  },
  {
    question: 'Can we track family seats, plus-ones, and separate ceremony or reception replies?',
    answer:
      'Yes. Each personalized link can reflect the exact number of seats for a family or couple, plus custom RSVP questions for ceremony vs. reception attendance, meal choices, or dietary needs.',
  },
  {
    question: 'What other Lebanese occasions do you design invitations for?',
    answer:
      'In addition to weddings, we design custom digital invitations with RSVP for engagements, Kateb Kteb, baptisms, Awwal Erbene, bridal showers, birthdays, and anniversaries.',
  },
  {
    question: 'How much is the Guest Photo QR add-on?',
    answer:
      'Guest Photo QR is an optional one-time $49 add-on. Place the QR code on your wedding tables so guests scan and upload photos and videos into one shared gallery with no app.',
  },
  {
    question: 'What if our wedding time or venue changes?',
    answer:
      'We update the live invitation page for you and every guest sees the latest details from the exact same link—no reprinting or re-sending needed.',
  },
];

const relatedLinks = [
  { href: '/digital-wedding-invitation-with-rsvp', label: 'Digital wedding invitation with RSVP' },
  { href: '/digital-wedding-invitations-lebanon', label: 'Digital wedding invitations in Lebanon' },
  { href: '/digital-wedding-invitations', label: 'Digital wedding invitations guide' },
  { href: '/ar/digital-wedding-invitations-lebanon', label: 'دعوات زفاف إلكترونية في لبنان' },
  { href: '/ar/digital-wedding-invitation-with-rsvp', label: 'دعوة زفاف إلكترونية مع تأكيد الحضور' },
  { href: '/wedding-rsvp-website', label: 'Wedding RSVP website' },
  { href: '/kateb-kteb-invitation', label: 'Kateb Kteb invitation' },
  { href: '/wedding-photo-qr-code', label: 'Guest Photo QR ($49)' },
];

const invitationProductJsonLd = buildProductJsonLd({
  name: 'Digital Wedding Invitation with RSVP',
  description: DESCRIPTION,
  path: PATH,
});

const invitationServiceJsonLd = buildServiceJsonLd({
  name: 'Custom Digital Wedding Invitation with RSVP in Lebanon',
  path: PATH,
  description: DESCRIPTION,
});

const invitationBreadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Digital Wedding Invitation', path: PATH },
]);

const invitationFaqJsonLd = buildFaqJsonLd(invitationFaqs, 'en-LB');

const invitationHowToJsonLd = buildHowToJsonLd({
  name: 'How to create a digital wedding invitation with RSVP in Lebanon',
  description:
    'Create and share a custom WhatsApp wedding invitation with RSVP tracking in three simple steps.',
  steps: howSteps,
});

const invitationWebPageJsonLd = buildWebPageJsonLd({
  path: PATH,
  name: TITLE,
  description: DESCRIPTION,
});

function Tick() {
  return (
    <span className="tick" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
        <path d="M5 13l4 4L19 7" />
      </svg>
    </span>
  );
}

export default function InvitationPage() {
  return (
    <div className="invitation-page" data-screen-label="Digital Invitation Page">
      <Header active="invitation" centered withBrand={false} />

      <main>
        <div className="hero">
          <div className="hero__content">
            <div className="inner">
              <nav className="invitation-breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Digital Wedding Invitation</span>
              </nav>
              <p className="eyebrow">Digital Wedding Invitation · Lebanon</p>
              <h1>
                Digital wedding invitations
                <br />
                with <em>RSVP</em>.
              </h1>
              <p className="sub">
                Custom-designed for Lebanese brides and grooms—and every celebration from
                engagements and Kateb Kteb to baptisms and Awwal Erbene. Share on WhatsApp in
                English, Arabic or French, with unlimited guests for one fair $99 price.
              </p>
              <div
                className="actions"
                style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 34 }}
              >
                <Link className="btn btn--accent" href="#pricing">
                  Get started for $99
                </Link>
                <Link className="btn btn--ghost" href="/digital-wedding-invitation-with-rsvp">
                  How RSVP works
                </Link>
              </div>
            </div>
          </div>
          <div className="hero__media">
            <img
              className="hero__media-img"
              src="/images/digital-wedding-invitation-phone-mockup.png"
              alt="An elegant digital wedding invitation with RSVP displayed on a phone with venue map and details"
              width="1072"
              height="1467"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </div>

        <section className="pricing" id="pricing">
          <div className="wrap">
            <div className="pricing-grid">
              <div className="price-panel">
                <p className="eyebrow">Simple, one-time pricing</p>
                <h2>Everything, for one fair price.</h2>
                <div className="price-big">
                  <span className="amt">
                    <sup>$</sup>99
                  </span>
                  <span className="meta">
                    <b>One-time payment (USD)</b>No subscriptions.
                    <br />
                    No per-guest charges.
                  </span>
                </div>
                <p className="note">
                  Invite 100 guests in Beirut or 700 across Lebanon and the diaspora—the price never
                  moves. Built once, beautifully, for your wedding day.
                </p>
                <div className="actions">
                  <a
                    className="btn btn--accent"
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    CONTACT US ON WHATSAPP <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>

              <div className="included" id="included">
                <h3>
                  $99 includes <span className="divider-dot">·</span> everything below
                </h3>
                <ul className="feat-list">
                  <li>
                    <Tick />
                    <span className="ftxt">
                      Unlimited number of invitees
                      <small>Built for big Lebanese guest lists—no caps, no per-guest fees</small>
                    </span>
                  </li>
                  <li>
                    <Tick />
                    <span className="ftxt">
                      Custom wedding design in English, Arabic or French
                      <small>Tailored to your colors, monogram, fonts, photos &amp; wording</small>
                    </span>
                  </li>
                  <li>
                    <Tick />
                    <span className="ftxt">
                      Built-in RSVP management &amp; instant email alerts
                      <small>Track every yes, no, family seat count &amp; plus-one in one place</small>
                    </span>
                  </li>
                  <li>
                    <Tick />
                    <span className="ftxt">
                      Personalized WhatsApp link for every guest or family
                      <small>Named greetings tied automatically to each RSVP reply</small>
                    </span>
                  </li>
                  <li>
                    <Tick />
                    <span className="ftxt">
                      Ceremony &amp; reception maps (Google Maps &amp; Waze)
                      <small>Church, mosque, or civil ceremony plus venue directions in one tap</small>
                    </span>
                  </li>
                  <li>
                    <Tick />
                    <span className="ftxt">
                      Background music &amp; day-of schedule
                      <small>Set the mood and share Zaffe, ceremony, and dinner timings</small>
                    </span>
                  </li>
                </ul>
                <p className="addon-note">
                  Add <Link href="/wedding-photo-qr-code">Guest Photo QR</Link>{' '}
                  <span className="free-pill">+$49</span> to collect every guest&apos;s wedding
                  photos and videos automatically.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="how" id="how-it-works">
          <div className="how-head">
            <p className="eyebrow">How it works</p>
            <h2>From WhatsApp message to confirmed guest list.</h2>
          </div>
          <div className="steps">
            {howSteps.map((step, idx) => (
              <div className="step" key={step.title}>
                <div className="num">{String(idx + 1).padStart(2, '0')}</div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="faq" id="faq">
          <div className="wrap faq-wrap">
            <div className="faq-head">
              <p className="eyebrow">Digital wedding invitation FAQ</p>
              <h2>Questions Lebanese brides &amp; grooms ask before starting.</h2>
              <p>
                Everything below is included in your custom digital wedding invitation with RSVP and
                personalized guest links, plus an optional Guest Photo QR for $49.
              </p>
            </div>
            <div className="faq-list">
              {invitationFaqs.map(({ question, answer }) => (
                <article className="faq-item" key={question}>
                  <h3>{question}</h3>
                  <p>{answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <nav className="related-band" aria-label="Explore more wedding invitation guides">
          <div className="wrap">
            <h2>Explore digital wedding invitations in Lebanon</h2>
            <ul>
              {relatedLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <section className="cta-band" id="cta">
          <div className="wrap">
            <h2>
              Ready to send something <em>unforgettable</em>?
            </h2>
            <p>
              One custom digital wedding invitation with RSVP and unlimited guests for $99—and add
              the Guest Photo QR for $49 anytime.
            </p>
            <div className="actions">
              <a
                className="btn btn--light"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                CONTACT US ON WHATSAPP <span aria-hidden="true">↗</span>
              </a>
              <Link className="btn btn--light-ghost" href="/wedding-photo-qr-code">
                Explore Guest Photo QR
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer middleText="One-time $99 · unlimited invitees · Guest Photo QR add-on $49" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(invitationProductJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(invitationServiceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(invitationFaqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(invitationHowToJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(invitationBreadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(invitationWebPageJsonLd) }}
      />
    </div>
  );
}
