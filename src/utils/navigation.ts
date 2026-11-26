export type ActivePage = 'home' | 'credits';

export function isCreditsHref(href: string): boolean {
  const normalized = href.trim().toLowerCase();
  return (
    normalized === '#credits' ||
    normalized === '#/credits' ||
    normalized === '/credits'
  );
}

export function resolvePageFromLocation(pathname: string, hash: string): ActivePage {
  const cleanPath = pathname.trim().toLowerCase().replace(/\/+$/, '');
  const cleanHash = hash.trim().toLowerCase();

  if (
    cleanPath.endsWith('/credits') ||
    cleanHash === '#credits' ||
    cleanHash === '#/credits'
  ) {
    return 'credits';
  }

  return 'home';
}

export function getSectionIdFromHref(href: string): string | null {
  const trimmed = href.trim();
  if (!trimmed.startsWith('#')) return null;
  const id = trimmed.slice(1);
  if (!id || id === 'credits' || id === '/credits') return null;
  return id;
}
