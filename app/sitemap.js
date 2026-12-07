import { buildSitemapEntries } from '@/lib/seo';

const LAST_MODIFIED = '2026-12-07';

export default function sitemap() {
  return buildSitemapEntries(LAST_MODIFIED);
}
