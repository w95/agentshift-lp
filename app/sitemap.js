import { ROUTES, SITE_URL } from '@/data/site'

// Date of the last content change. Bump it when page content changes; reading
// the clock instead would opt the route out of static generation.
const LAST_MODIFIED = '2026-12-06'

export default function sitemap() {
  return ROUTES.map((route) => ({
    url: new URL(route.path, SITE_URL).toString(),
    lastModified: LAST_MODIFIED,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))
}
