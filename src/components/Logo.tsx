/**
 * Uptime M - the mikezino.com mark.
 * A grotesk "M" in the site's blue->violet gradient, capped with a green "live"
 * node: the same signal that runs through the hero's `live` tags and coverage bars.
 * Drawn in a 32px coordinate space so it stays crisp from the header down to a
 * 16px favicon. The same geometry is rasterized into /public/favicon.
 */
export default function Logo({ size = 28, title }: { size?: number; title?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      {title && <title>{title}</title>}
      <defs>
        <linearGradient id="mzMark" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#5b8cff" />
          <stop offset="1" stopColor="#8f6bff" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8.5" fill="url(#mzMark)" />
      <path
        d="M7 23 V11 L15 18 L23 11 V23"
        fill="none"
        stroke="#fff"
        strokeWidth="3.4"
        strokeLinejoin="miter"
        strokeLinecap="round"
      />
      <circle cx="25.5" cy="7" r="3.4" fill="#3fb950" stroke="#0d1117" strokeWidth="1.5" />
    </svg>
  )
}
