export const ROUTE_RECOVERY_PARAM = '__route';

export type RouteRecovery = {
  url: string;
  restored: boolean;
};

export function normalizeBasePath(value: string): string {
  const basePath = value.trim() || '/';

  if (/^[a-z][a-z\d+.-]*:/i.test(basePath) || basePath.startsWith('//') || /[\\?#]/.test(basePath)) {
    throw new Error('A base deve ser um caminho relativo, sem protocolo, query ou hash.');
  }

  const path = basePath.replace(/^\/+|\/+$/g, '');
  return path ? `/${path}/` : '/';
}

export function getSafeRecoveredRoute(route: string, basePath: string, origin: string): string | null {
  if (
    !route.startsWith('/') ||
    route.startsWith('//') ||
    route.includes('\\') ||
    /[\u0000-\u0020\u007f]/.test(route) ||
    /^[a-z][a-z\d+.-]*:/i.test(route)
  ) {
    return null;
  }

  try {
    const base = normalizeBasePath(basePath);
    const originUrl = new URL(origin);
    const routeUrl = new URL(route, originUrl);

    if (routeUrl.origin !== originUrl.origin) return null;

    const baseDirectory = base === '/' ? '/' : base.slice(0, -1);
    const isWithinBase = base === '/'
      || routeUrl.pathname === baseDirectory
      || routeUrl.pathname.startsWith(base);

    if (!isWithinBase) return null;

    const recoveredPath = base !== '/' && routeUrl.pathname === baseDirectory ? base : routeUrl.pathname;
    return `${recoveredPath}${routeUrl.search}${routeUrl.hash}`;
  } catch {
    return null;
  }
}

export function getRouteRecovery(currentUrl: string, basePath: string): RouteRecovery | null {
  let url: URL;

  try {
    url = new URL(currentUrl);
  } catch {
    return null;
  }

  if (!url.searchParams.has(ROUTE_RECOVERY_PARAM)) return null;

  const route = url.searchParams.get(ROUTE_RECOVERY_PARAM) ?? '';
  url.searchParams.delete(ROUTE_RECOVERY_PARAM);

  const recoveredRoute = route ? getSafeRecoveredRoute(route, basePath, url.origin) : null;
  const cleanUrl = `${url.pathname}${url.search}${url.hash}`;

  return {
    url: recoveredRoute ?? cleanUrl,
    restored: recoveredRoute !== null,
  };
}

export function createNotFoundRecoveryScript(basePath: string): string {
  const serializedBase = JSON.stringify(normalizeBasePath(basePath))
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');

  return `<script>
(() => {
  'use strict';
  const basePath = ${serializedBase};
  const route = window.location.pathname + window.location.search + window.location.hash;
  window.location.replace(basePath + '?${ROUTE_RECOVERY_PARAM}=' + encodeURIComponent(route));
})();
</script>`;
}
