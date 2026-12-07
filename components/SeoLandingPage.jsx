import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const SITE_URL = 'https://mywedding.events';
const WHATSAPP = 'https://wa.me/96178822978';

// Internal links shown at the bottom of every landing page so search engines
// (and guests) can reach the money pages and the Lebanon pages from anywhere.
const DEFAULT_RELATED = [
  { href: '/digital-wedding-invitations-lebanon', label: 'Digital wedding invitations in Lebanon' },
  { href: '/ar/digital-wedding-invitations-lebanon', label: 'دعوات زفاف إلكترونية في لبنان' },
  { href: '/kateb-kteb-invitation', label: 'Kateb Kteb digital invitation' },
  { href: '/digital-wedding-invitation-with-rsvp', label: 'Wedding invitation with RSVP' },
  { href: '/wedding-rsvp-website', label: 'Wedding RSVP website' },
  { href: '/online-wedding-invitations', label: 'Online wedding invitations' },
  { href: '/paperless-wedding-invitations', label: 'Paperless wedding invitations' },
  { href: '/custom-wedding-invitation-website', label: 'Custom wedding invitation website' },
  { href: '/wedding-photo-qr-code', label: 'Wedding photo QR code' },
  { href: '/faq', label: 'Digital invitation FAQ' },
];

function Tick() {
  return (
    <span className="tick" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M5 13l4 4L19 7" /></svg>
    </span>
  );
}

export default function SeoLandingPage({
  eyebrow,
  title,
  intro,
  heroImage = '/images/digital-wedding-invitation-phone-mockup.png',
  heroImageAlt = 'A digital invitation displayed on a phone',
  secondaryCta = { label: 'See the $99 invitation', href: '/digital-wedding-invitation' },
  highlights,
  highlightsEyebrow = 'What’s included',
  highlightsTitle = 'Everything your occasion needs, in one link',
  highlightsNote = 'Included with your custom digital invitation, a one-time $99, with unlimited guests and no per-guest fees.',
  sections,
  faqs,
  faqLead,
  ctaTitle = 'Ready to make your event details easier to share?',
  ctaText = 'Tell us about your occasion on WhatsApp and we’ll start your custom digital invitation with RSVP included, all for one fair price, and add the Guest Photo QR for $49 whenever you like.',
  path,
  breadcrumbName,
  lang,
  dir,
  whatsappLabel = 'Contact us on WhatsApp',
  faqEyebrow = 'FAQ',
  faqTitle = 'Helpful answers before you decide.',
  relatedTitle = 'Explore more',
  relatedLinks = DEFAULT_RELATED,
  extraJsonLd = [],
}) {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };

  const breadcrumbJsonLd = path
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: breadcrumbName || eyebrow, item: `${SITE_URL}${path}` },
        ],
      }
    : null;

  const related = relatedLinks.filter((link) => link.href !== path);

  return (
    <div className="landing-page" data-screen-label={title} lang={lang} dir={dir}>
      <Header centered withBrand={false} />

      <section className="seo-hero">
        <div className="seo-hero__content">
          <div className="inner">
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="sub">{intro}</p>
            <div className="actions">
              <a className="btn btn--accent" href={WHATSAPP} target="_blank" rel="noopener noreferrer">{whatsappLabel} <span aria-hidden="true">↗</span></a>
              <Link className="btn btn--ghost" href={secondaryCta.href}>{secondaryCta.label}</Link>
            </div>
          </div>
        </div>
        <div className="seo-hero__media">
          <img src={heroImage} alt={heroImageAlt} loading="eager" fetchPriority="high" decoding="async" />
        </div>
      </section>

      {highlights && highlights.length > 0 ? (
        <section className="seo-highlights">
          <div className="wrap">
            <div className="seo-highlights__head">
              <p className="eyebrow">{highlightsEyebrow}</p>
              <h2>{highlightsTitle}</h2>
              {highlightsNote ? <p className="seo-highlights__note">{highlightsNote}</p> : null}
            </div>
            <ul className="seo-feat-list">
              {highlights.map((item) => (
                <li key={item.title}><Tick /><span className="ftxt">{item.title}<small>{item.desc}</small></span></li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {sections.map((section) => (
        <section className="landing-section" key={section.heading}>
          <div className="wrap landing-grid">
            <div>
              <p className="eyebrow">{section.eyebrow}</p>
              <h2>{section.heading}</h2>
            </div>
            <div className="landing-copy">
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.items ? (
                <ul className="landing-list">
                  {section.items.map((item) => <li key={item}><strong>{item.split(':')[0]}:</strong>{item.includes(':') ? item.slice(item.indexOf(':') + 1) : ''}</li>)}
                </ul>
              ) : null}
            </div>
          </div>
        </section>
      ))}

      <section className="landing-section" id="faq">
        <div className="wrap">
          <p className="eyebrow">{faqEyebrow}</p>
          <h2>{faqTitle}</h2>
          {faqLead ? <p className="landing-faq-lead">{faqLead}</p> : null}
          <div className="landing-faq">
            {faqs.map(({ question, answer }) => (
              <article key={question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <nav className="landing-section landing-related" aria-label={relatedTitle}>
          <div className="wrap">
            <h2>{relatedTitle}</h2>
            <ul>
              {related.map((link) => (
                <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
              ))}
            </ul>
          </div>
        </nav>
      ) : null}

      <section className="cta-band">
        <div className="wrap">
          <h2>{ctaTitle}</h2>
          <p>{ctaText}</p>
          <div className="actions">
            <a className="btn btn--light" href={WHATSAPP} target="_blank" rel="noopener noreferrer">{whatsappLabel} <span aria-hidden="true">↗</span></a>
            <Link className="btn btn--light-ghost" href={secondaryCta.href}>{secondaryCta.label}</Link>
          </div>
        </div>
      </section>
      <Footer middleText="Digital invitations · RSVP · Guest Photo QR" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      {breadcrumbJsonLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      ) : null}
      {extraJsonLd.map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      ))}
    </div>
  );
}
