/** Prefix site paths with Astro `base` (root `/` on sevenbyte.jp; overridable via PUBLIC_BASE_PATH). */
export const base = import.meta.env.BASE_URL;

export function path(to: string): string {
  const cleaned = to.replace(/^\//, '');
  return `${base}${cleaned}`;
}
