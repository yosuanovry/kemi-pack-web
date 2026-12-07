const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** Prefix an internal path with the site base (GitHub Pages serves under /kemi-pack-web/). */
export function url(path = ''): string {
  return base + path.replace(/^\//, '');
}

/** True when `path` is the current page or a parent section of it. */
export function isCurrent(current: string, path: string): boolean {
  const target = url(path);
  if (path === '' || path === '/') return current === target;
  return current.startsWith(target);
}
