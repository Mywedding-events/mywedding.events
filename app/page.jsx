import './home.css';
import Header from '@/components/Header';
import Slider from '@/components/Slider';
import {
  buildPageMetadata,
  buildProductJsonLd,
  buildServiceJsonLd,
  buildWebPageJsonLd,
} from '@/lib/seo';

const HOME_TITLE = 'Digital Wedding Invitations with RSVP in Lebanon | My Day';
const HOME_DESCRIPTION =
  'Custom digital wedding invitations with RSVP for Lebanese brides and grooms. Share on WhatsApp in English, Arabic or French. One-time $99, unlimited guests.';

export const metadata = buildPageMetadata({
  path: '/',
  title: HOME_TITLE,
  absoluteTitle: true,
  description: HOME_DESCRIPTION,
  languages: {
    'en-LB': '/',
    'ar-LB': '/ar/digital-wedding-invitations-lebanon',
    'x-default': '/',
  },
});

const homeProductJsonLd = buildProductJsonLd({
  name: 'Digital Wedding Invitation with RSVP',
  description:
    'A custom digital wedding invitation with RSVP for Lebanese brides and grooms, shared on WhatsApp in English, Arabic or French, with personalized guest links, ceremony & venue maps, and music.',
  path: '/digital-wedding-invitation',
});

const homeServiceJsonLd = buildServiceJsonLd({
  name: 'Digital Wedding Invitations with RSVP in Lebanon',
  path: '/',
  description: HOME_DESCRIPTION,
});

const homeWebPageJsonLd = buildWebPageJsonLd({
  path: '/',
  name: HOME_TITLE,
  description: HOME_DESCRIPTION,
});

export default function HomePage() {
  return (
    <div className="home" data-screen-label="Home">
      <Header centered withBrand={false} />
      <main className="home-main">
        <Slider />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeProductJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeServiceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeWebPageJsonLd) }}
      />
    </div>
  );
}
