// Empty when served from the domain root; set only if `base` is added to astro.config
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix an absolute site path with the deployment base path. */
export function u(path: string): string {
  if (!path || !path.startsWith('/')) return path;
  return base + path;
}

/** Strip the base prefix from Astro.url.pathname for active-link detection. */
export function stripBase(pathname: string): string {
  if (!base) return pathname;
  return pathname.startsWith(base) ? pathname.slice(base.length) || '/' : pathname;
}
