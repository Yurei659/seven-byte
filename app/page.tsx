/**
 * Fallback only — next.config rewrites `/` to `public/landing/index.html`
 * via beforeFiles so the static landing is the homepage.
 */
export default function HomePage() {
  return null;
}
