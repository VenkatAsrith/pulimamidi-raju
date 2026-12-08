export const BASE_URL = import.meta.env.BASE_URL || '/';

export function assetUrl(path) {
  if (!path) return '';
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path;
  const cleanBase = BASE_URL.endsWith('/') ? BASE_URL : `${BASE_URL}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${cleanBase}${cleanPath}`;
}

export function routeUrl(routePath) {
  const cleanBase = BASE_URL.endsWith('/') ? BASE_URL.slice(0, -1) : BASE_URL;
  const cleanRoute = routePath === '/' ? '/' : routePath.startsWith('/') ? routePath : `/${routePath}`;
  if (!cleanBase) return cleanRoute;
  return cleanRoute === '/' ? `${cleanBase}/` : `${cleanBase}${cleanRoute}`;
}

export function stripBasePath(pathname) {
  const cleanBase = BASE_URL.endsWith('/') ? BASE_URL.slice(0, -1) : BASE_URL;
  if (cleanBase && pathname.startsWith(cleanBase)) {
    const rest = pathname.slice(cleanBase.length);
    return rest || '/';
  }
  return pathname || '/';
}
