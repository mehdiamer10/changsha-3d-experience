// Resolves a public asset path against the deployed base URL.
//
// Vite serves the app from `/` in development but from `/<repo>/` on GitHub
// Pages. Any string that starts with `/` in JSX, data files or loaders is an
// absolute path from the domain root, so it would 404 under a subpath.
// `assetUrl` prefixes `import.meta.env.BASE_URL` instead, which Vite fills in
// from the `base` option in vite.config.js.
//
//   assetUrl('/assets/landmarks/orange-isle.jpg')
//   dev  -> /assets/landmarks/orange-isle.jpg
//   prod -> /changsha-3d-experience/assets/landmarks/orange-isle.jpg
//
// Absolute remote URLs and data/blob URIs are returned untouched.

const RAW_BASE = import.meta.env.BASE_URL || '/'

/** Base URL guaranteed to end with exactly one slash. */
export const BASE_URL = RAW_BASE.endsWith('/') ? RAW_BASE : `${RAW_BASE}/`

export function assetUrl(path) {
  if (!path) return path
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(path)) return path
  if (path.startsWith('#')) return path
  return `${BASE_URL}${path.replace(/^\/+/, '')}`
}

/** Absolute URL on the current origin, e.g. for QR codes and share links. */
export function absoluteUrl(path = '') {
  if (typeof window === 'undefined') return assetUrl(path)
  return new URL(assetUrl(path), window.location.href).href
}

export default assetUrl
