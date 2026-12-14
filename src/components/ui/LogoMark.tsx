/** SimpleDesign logomark - vector re-draw of the "S" mark from the studio's Instagram profile.
 *  Replace with the original vector file (SVG) when available. */
export function LogoMark({ className = "", disc = true }: { className?: string; disc?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={className} role="presentation">
      {disc && <circle cx="50" cy="50" r="50" fill="#232323" />}
      <g fill="#F4622A">
        <path d="M22 41V31a9 9 0 0 1 9-9h11v19z" />
        <path d="M47 37a16 15 0 0 1 32 0z" />
        <circle cx="49" cy="51" r="5" />
        <path d="M79 42v30H57q0-30 22-30z" />
        <path d="M25 75a16 14 0 0 1 32 0z" />
      </g>
    </svg>
  );
}
