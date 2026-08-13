/**
 * Edge entry for mikezino.com.
 *
 * Exists for one reason: collapse the four crawlable variants of every URL
 * (http/https x apex/www) onto one canonical origin with a 301, so search
 * engines see a single page instead of four duplicates. Everything else is
 * handed straight to the static assets built into dist/.
 *
 * This runs before asset serving (assets.run_worker_first in wrangler.jsonc) -
 * without that, a request for "/" would be answered by index.html directly and
 * never reach this handler.
 */
const CANONICAL_HOST = 'mikezino.com'

export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    // Only canonicalise the real domain. Preview deploys (*.workers.dev) and
    // local dev must serve as-is, or they'd bounce users to production.
    const isSiteHost = url.hostname === CANONICAL_HOST || url.hostname === `www.${CANONICAL_HOST}`
    const isCanonical = url.protocol === 'https:' && url.hostname === CANONICAL_HOST

    if (isSiteHost && !isCanonical) {
      url.protocol = 'https:'
      url.hostname = CANONICAL_HOST
      url.port = ''
      // 301: permanent, so crawlers collapse the duplicates and link equity follows.
      return Response.redirect(url.toString(), 301)
    }

    return env.ASSETS.fetch(request)
  },
}
