/**
 * Prompt M - the mikezino.com mark.
 * A terminal chip: dark ground with a gradient keyline, an "M" typed in the
 * site's blue->violet gradient, and a green block cursor waiting after it -
 * the same cursor that blinks in the hero's TerminalWidget. Drawn in a 32px
 * coordinate space so it stays crisp from the header down to a 16px favicon.
 * The same geometry is rasterized into /public/favicon (see the favicon set).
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
      <rect
        x="0.9"
        y="0.9"
        width="30.2"
        height="30.2"
        rx="8"
        fill="#10161f"
        stroke="url(#mzMark)"
        strokeWidth="1.8"
      />
      <path
        d="M6.5 22.5 V9.5 L13 16 L19.5 9.5 V22.5"
        fill="none"
        stroke="url(#mzMark)"
        strokeWidth="3.2"
        strokeLinejoin="miter"
        strokeLinecap="round"
      />
      <rect className="logo-cursor" x="23" y="16.3" width="4.2" height="6.2" rx="0.9" fill="#3fb950" />
    </svg>
  )
}
