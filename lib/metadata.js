import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE } from '@/data/site'

/**
 * Per-page metadata. Next.js merges metadata shallowly, so a page that only
 * set `title` would inherit the layout's canonical and og:url and point every
 * route back at the homepage. Each page states its own path here instead.
 * Relative URLs resolve against `metadataBase` from the root layout.
 */
// A page-level `openGraph` replaces the layout's whole object, which also drops
// the image contributed by app/opengraph-image.js, so it is restated here.
const SOCIAL_IMAGE = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: SITE_TITLE,
}

export function pageMeta(path, { title, description = SITE_DESCRIPTION, ...rest } = {}) {
  const socialTitle = title ? `${title} — ${SITE_NAME}` : SITE_TITLE

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title: socialTitle,
      description,
      url: path,
      images: [SOCIAL_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@agentshift',
      title: socialTitle,
      description,
      images: [SOCIAL_IMAGE],
    },
    ...rest,
  }
}
