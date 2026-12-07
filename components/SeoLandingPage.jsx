import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  WHATSAPP_URL,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildHowToJsonLd,
  buildWebPageJsonLd,
} from '@/lib/seo';

// Internal links shown at the bottom of every landing page so search engines
// (and couples) can reach every Lebanon, RSVP, and invitation hub from anywhere.
const DEFAULT_RELATED = [
  { href: '/digital-wedding-invitations-lebanon', label: 'Digital wedding invitations in Lebanon' },
  { href: '/digital-wedding-invitation-with-rsvp', label: 'Digital wedding invitation with RSVP' },
  { href: '/digital-wedding-invitations', label: 'Digital wedding invitations' },
  { href: '/ar/digital-wedding-invitations-lebanon', label: 'دعوات زفاف إلكترونية في لبنان' },
  { href: '/ar/digital-wedding-invitation-with-rsvp', label: 'دعوة زفاف إلكترونية مع تأكيد الحضور' },
  { href: '/wedding-rsvp-website', label: 'Wedding RSVP website' },
  { href: '/kateb-kteb-invitation', label: 'Kateb Kteb digital invitation' },
  { href: '/online-wedding-invitations', label: 'Online wedding invitations' },
  { href: '/paperless-wedding-invitations', label: 'Paperless wedding invitations' },
  { href: '/custom-wedding-invitation-website', label: 'Custom wedding invitation website' },
  { href: '/wedding-photo-qr-code', label: 'Wedding photo QR code' },
  { href: '/faq', label: 'Digital invitation FAQ' },
];

function Tick() {
  return (
    <span className="tick" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
        <path d="M5 13l4 4L19 7" />
      </svg>
    </span>
  );
}

export default function SeoLandingPage({
  eyebrow,
  title,
  intro,
  heroImage = '/images/digital-wedding-invitation-phone-mockup.png',
  heroImageAlt = 'A digital wedding invitation with RSVP displayed on a phone',
  secondaryCta = { label: 'See the $99 invitation', href: '/digital-wedding-invitation' },
  highlights,
  highlightsEyebrow = 'What’s included',
  highlightsTitle = 'Everything your occasion needs, in one link',
  highlightsNote = 'Included with your custom digital invitation, a one-time $99, with unlimited guests and no per-guest fees.',
  steps,
  comparison,
  sections,
  faqs,
  faqLead,
  ctaTitle = 'Ready to make your wedding details easier to share?',
  ctaText = 'Tell us about your occasion on WhatsApp and we’ll start your custom digital wedding invitation with RSVP included, all for one fair price, and add the Guest Photo QR for $49 whenever you like.',
  path,
  activeNav,
  breadcrumbName,
  homeLabel = 'Home',
  lang,
  dir,
  whatsappLabel = 'Contact us on WhatsApp',
  faqEyebrow = 'FAQ',
  faqTitle = 'Helpful answers before you decide.',
  relatedTitle = 'Explore more',
  relatedLinks = DEFAULT_RELATED,
  extraJsonLd = [],
}) {
  const inLanguage = lang === 'ar' ? 'ar-LB' : 'en-LB';
  const faqJsonLd = buildFaqJsonLd(faqs, inLanguage);

  const breadcrumbJsonLd = path
    ? buildBreadcrumbJsonLd([
        { name: homeLabel, path: '/' },
        { name: breadcrumbName || eyebrow, path },
      ])
    : null;

  const webPageJsonLd = path
    ? buildWebPageJsonLd({
        path,
        name: title,
        description: intro,
        inLanguage,
      })
    : null;

  const howToJsonLd =
    steps && steps.items && steps.items.length > 0
      ? buildHowToJsonLd({
          name: steps.title,
          description: steps.lead || intro,
          steps: steps.items,
          inLanguage,
        })
      : null;

  const related = relatedLinks.filter((link) => link.href !== path);

  return (
    <div className="landing-page" data-screen-label={title} lang={lang} dir={dir}>
      <Header active={activeNav} centered withBrand={false} />

      <main>
        <section className="seo-hero">
          <div className="seo-hero__content">
            <div className="inner">
              {path ? (
                <nav className="seo-breadcrumb" aria-label="Breadcrumb">
                  <Link href="/">{homeLabel}</Link>
                  <span aria-hidden="true">/</span>
                  <span aria-current="page">{breadcrumbName || eyebrow}</span>
                </nav>
              ) : null}
              <p className="eyebrow">{eyebrow}</p>
              <h1>{title}</h1>
              <p className="sub">{intro}</p>
              <div className="actions">
                <a className="btn btn--accent" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  {whatsappLabel} <span aria-hidden="true">↗</span>
                </a>
                <Link className="btn btn--ghost" href={secondaryCta.href}>
                  {secondaryCta.label}
                </Link>
              </div>
            </div>
          </div>
          <div className="seo-hero__media">
            <img
              src={heroImage}
              alt={heroImageAlt}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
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
                  <li key={item.title}>
                    <Tick />
                    <span className="ftxt">
                      {item.title}
                      <small>{item.desc}</small>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        {steps && steps.items && steps.items.length > 0 ? (
          <section className="landing-section seo-steps-band">
            <div className="wrap">
              <div className="seo-steps__head">
                <p className="eyebrow">{steps.eyebrow}</p>
                <h2>{steps.title}</h2>
                {steps.lead ? <p className="seo-highlights__note">{steps.lead}</p> : null}
              </div>
              <ol className="seo-steps-grid">
                {steps.items.map((step, idx) => (
                  <li className="seo-step-card" key={step.title}>
                    <span className="seo-step-num" aria-hidden="true">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ) : null}

        {comparison && comparison.rows && comparison.rows.length > 0 ? (
          <section className="landing-section seo-compare-band">
            <div className="wrap">
              <div className="seo-steps__head">
                <p className="eyebrow">{comparison.eyebrow}</p>
                <h2>{comparison.title}</h2>
                {comparison.lead ? <p className="seo-highlights__note">{comparison.lead}</p> : null}
              </div>
              <div className="seo-compare-wrap">
                <table className="seo-compare-table">
                  <thead>
                    <tr>
                      <th scope="col">{comparison.columns[0]}</th>
                      <th scope="col">{comparison.columns[1]}</th>
                      <th scope="col">{comparison.columns[2]}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.rows.map((row) => (
                      <tr key={row.label}>
                        <th scope="row">{row.label}</th>
                        <td className="is-highlight">{row.digital}</td>
                        <td>{row.printed}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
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
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.items ? (
                  <ul className="landing-list">
                    {section.items.map((item) => (
                      <li key={item}>
                        <strong>{item.split(':')[0]}:</strong>
                        {item.includes(':') ? item.slice(item.indexOf(':') + 1) : ''}
                      </li>
                    ))}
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
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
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
              <a className="btn btn--light" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                {whatsappLabel} <span aria-hidden="true">↗</span>
              </a>
              <Link className="btn btn--light-ghost" href={secondaryCta.href}>
                {secondaryCta.label}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer middleText="Digital invitations · RSVP · Guest Photo QR · Lebanon" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {breadcrumbJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
      ) : null}
      {webPageJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
        />
      ) : null}
      {howToJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
        />
      ) : null}
      {extraJsonLd.map((data, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}
    </div>
  );
}
