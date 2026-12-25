import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// ---------------------------------------------------------------------------
// Deployment base path
//
// GitHub Pages serves a *project* repository from https://<user>.github.io/<repo>/
// so every asset URL must be prefixed with that subpath. Vite's `base` option
// does that for us: it rewrites the URLs it generates and exposes the same value
// at runtime as `import.meta.env.BASE_URL` (used by src/utils/assetUrl.js for
// files in public/).
//
//   dev / preview-local   ->  '/'                         (npm run dev)
//   production build      ->  '/changsha-3d-experience/'   (npm run build)
//
// Override for a different repository name, a custom domain or a user site:
//   VITE_BASE_PATH=/my-other-repo/ npm run build
//   VITE_BASE_PATH=/               npm run build   (username.github.io)
// ---------------------------------------------------------------------------

const DEFAULT_REPO_PATH = '/changsha-3d-experience/'

function normalizeBase(value) {
  if (!value) return DEFAULT_REPO_PATH
  if (value === '/') return '/'
  const withLead = value.startsWith('/') ? value : `/${value}`
  return withLead.endsWith('/') ? withLead : `${withLead}/`
}

export default defineConfig(({ command, isPreview }) => {
  // `vite preview` reports command 'serve' with isPreview: true, but it serves
  // the *production* bundle, so it must use the production base path too.
  const isProductionBundle = command === 'build' || isPreview
  const base = normalizeBase(
    process.env.VITE_BASE_PATH ?? (isProductionBundle ? DEFAULT_REPO_PATH : '/'),
  )

  return {
    base,
    plugins: [react()],

    define: {
      // Cesium resolves Workers/, Assets/, ThirdParty/ and Widgets/ relative to
      // this value. It must point at the *deployed* copy in dist/cesium/, not at
      // node_modules and not at the domain root.
      CESIUM_BASE_URL: JSON.stringify(`${base}cesium/`),
    },

    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      sourcemap: false,
      // Cesium is a large, deliberately lazy-loaded chunk; keep the log quiet
      // without changing how the code is split.
      chunkSizeWarningLimit: 2000,
    },

    server: {
      port: 5173,
      // Keep local development at http://localhost:5173/ — `base` is '/' in dev.
      strictPort: false,
    },

    preview: {
      port: 4173,
      // `npm run preview` serves the real production build at the real base
      // path, reproducing GitHub Pages: http://localhost:4173/changsha-3d-experience/
      strictPort: false,
    },
  }
})
