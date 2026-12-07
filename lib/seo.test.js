import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SITE_URL,
  SITE_NAME,
  SITE_ROUTES,
  DEFAULT_OG_IMAGE,
  buildPageMetadata,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildServiceJsonLd,
  buildProductJsonLd,
  buildHowToJsonLd,
  buildWebPageJsonLd,
  buildSitemapEntries,
  toAbsoluteUrl,
} from './seo';

test('toAbsoluteUrl normalizes relative and absolute URLs', () => {
  assert.equal(toAbsoluteUrl('/'), `${SITE_URL}/`);
  assert.equal(
    toAbsoluteUrl('/digital-wedding-invitation-with-rsvp'),
    `${SITE_URL}/digital-wedding-invitation-with-rsvp`
  );
  assert.equal(toAbsoluteUrl('faq'), `${SITE_URL}/faq`);
  assert.equal(toAbsoluteUrl('https://example.com/a'), 'https://example.com/a');
});

test('buildPageMetadata preserves OpenGraph images, siteName, Twitter cards, and alternates', () => {
  const meta = buildPageMetadata({
    path: '/digital-wedding-invitation-with-rsvp',
    title: 'Digital Wedding Invitation with RSVP in Lebanon',
    description:
      'Custom digital wedding invitation with RSVP for Lebanese brides and grooms. Share on WhatsApp in English, Arabic or French. One-time $99, unlimited guests.',
    languages: {
      'en-LB': '/digital-wedding-invitation-with-rsvp',
      'ar-LB': '/ar/digital-wedding-invitation-with-rsvp',
      'x-default': '/digital-wedding-invitation-with-rsvp',
    },
  });

  assert.equal(meta.alternates.canonical, '/digital-wedding-invitation-with-rsvp');
  assert.equal(meta.alternates.languages['ar-LB'], '/ar/digital-wedding-invitation-with-rsvp');
  assert.equal(meta.openGraph.siteName, SITE_NAME);
  assert.equal(meta.openGraph.type, 'website');
  assert.equal(meta.openGraph.locale, 'en_LB');
  assert.equal(meta.openGraph.images.length, 1);
  assert.equal(meta.openGraph.images[0].url, DEFAULT_OG_IMAGE);
  assert.equal(meta.twitter.card, 'summary_large_image');
  assert.equal(meta.twitter.images[0], DEFAULT_OG_IMAGE);
  assert.equal(meta.twitter.title, meta.openGraph.title);
});

test('buildPageMetadata configures Arabic RTL locale and alternates properly', () => {
  const meta = buildPageMetadata({
    path: '/ar/digital-wedding-invitation-with-rsvp',
    title: 'دعوة زفاف إلكترونية مع تأكيد الحضور في لبنان',
    description:
      'دعوة زفاف إلكترونية مع نظام تأكيد الحضور (RSVP) للعرسان في لبنان، تُرسل عبر واتساب مع رابط خاص لكل ضيف وعدد ضيوف غير محدود مقابل 99$.',
    locale: 'ar_LB',
  });

  assert.equal(meta.openGraph.locale, 'ar_LB');
  assert.deepEqual(meta.openGraph.alternateLocale, ['en_LB', 'fr_LB']);
});

test('JSON-LD builders produce valid Schema.org structures targeting Lebanon', () => {
  const service = buildServiceJsonLd({
    name: 'Digital Wedding Invitation with RSVP in Lebanon',
    path: '/digital-wedding-invitation-with-rsvp',
    description: 'Custom WhatsApp wedding invitation with RSVP tracking for Lebanon.',
  });
  assert.equal(service['@context'], 'https://schema.org');
  assert.equal(service['@type'], 'Service');
  assert.ok(service.areaServed.some((a) => a.name === 'Lebanon'));
  assert.ok(service.areaServed.some((a) => a.name === 'Beirut'));
  assert.equal(service.offers.length, 2);
  assert.equal(service.offers[0].price, '99');

  const product = buildProductJsonLd({
    description: 'Custom digital wedding invitation with RSVP.',
  });
  assert.equal(product['@type'], 'Product');
  assert.equal(product.offers.priceCurrency, 'USD');
  assert.equal(product.offers.eligibleRegion.name, 'Lebanon');

  const faq = buildFaqJsonLd([
    { question: 'Can guests RSVP on WhatsApp?', answer: 'Yes, directly from their link.' },
  ]);
  assert.equal(faq['@type'], 'FAQPage');
  assert.equal(faq.mainEntity.length, 1);
  assert.equal(faq.mainEntity[0]['@type'], 'Question');

  const howTo = buildHowToJsonLd({
    name: 'How to send a digital wedding invitation with RSVP in Lebanon',
    description: 'Four simple steps for Lebanese brides and grooms.',
    steps: [
      { title: 'Share your wedding details', desc: 'Send date, venue, and wording on WhatsApp.' },
      { title: 'Send personalized links', desc: 'Share each guest link via WhatsApp.' },
    ],
  });
  assert.equal(howTo['@type'], 'HowTo');
  assert.equal(howTo.step.length, 2);
  assert.equal(howTo.step[1].position, 2);

  const crumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Digital Wedding Invitation with RSVP', path: '/digital-wedding-invitation-with-rsvp' },
  ]);
  assert.equal(crumb['@type'], 'BreadcrumbList');
  assert.equal(crumb.itemListElement[1].item, `${SITE_URL}/digital-wedding-invitation-with-rsvp`);

  const webPage = buildWebPageJsonLd({
    path: '/digital-wedding-invitations-lebanon',
    name: 'Digital Wedding Invitations in Lebanon',
    description: 'Custom WhatsApp wedding invitations with RSVP.',
  });
  assert.equal(webPage['@type'], 'WebPage');
  assert.equal(webPage.isPartOf['@id'], `${SITE_URL}/#website`);
});

test('sitemap entries cover all key Lebanon & RSVP routes and maintain reciprocal hreflang pairs', () => {
  const entries = buildSitemapEntries('2026-12-07');
  const urls = new Set(entries.map((e) => e.url));

  assert.ok(urls.has(`${SITE_URL}/`));
  assert.ok(urls.has(`${SITE_URL}/digital-wedding-invitation`));
  assert.ok(urls.has(`${SITE_URL}/digital-wedding-invitations`));
  assert.ok(urls.has(`${SITE_URL}/digital-wedding-invitation-with-rsvp`));
  assert.ok(urls.has(`${SITE_URL}/digital-wedding-invitations-lebanon`));
  assert.ok(urls.has(`${SITE_URL}/ar/digital-wedding-invitations-lebanon`));
  assert.ok(urls.has(`${SITE_URL}/ar/digital-wedding-invitation-with-rsvp`));

  // Verify reciprocal hreflang on bilingual pairs
  const byPath = new Map(SITE_ROUTES.map((r) => [r.path, r]));
  const pairs = [
    ['/digital-wedding-invitations-lebanon', '/ar/digital-wedding-invitations-lebanon'],
    ['/digital-wedding-invitation-with-rsvp', '/ar/digital-wedding-invitation-with-rsvp'],
  ];
  for (const [enPath, arPath] of pairs) {
    const enRoute = byPath.get(enPath);
    const arRoute = byPath.get(arPath);
    assert.equal(enRoute.languages['ar-LB'], arPath);
    assert.equal(arRoute.languages['en-LB'], enPath);
    assert.equal(enRoute.languages['en-LB'], enPath);
    assert.equal(arRoute.languages['ar-LB'], arPath);
  }
});
