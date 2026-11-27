// import.meta.env.BASE_URL is '/MMCoir/' in production, '/' in dev
const base = import.meta.env.BASE_URL.replace(/\/$/, ''); // '/MMCoir' or ''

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
