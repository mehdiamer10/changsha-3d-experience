# Deploying the Changsha 3D Experience to GitHub Pages

This document describes the actual production setup in this repository. The app
is a static Vite build, so GitHub Pages can host it directly. There is no server
runtime and no Node process in production.

- **Production URL for a project repository:**
  `https://<github-user>.github.io/changsha-3d-experience/`
- **Local development:** `http://localhost:5173/`
- **Local production preview:** `http://localhost:4173/changsha-3d-experience/`

The deployment workflow lives at `.github/workflows/deploy.yml`. It builds the
site, verifies the bundle, uploads `dist/` and deploys it with the official GitHub
Pages actions.

---

## 1. What is configured

| Area | Configuration |
| --- | --- |
| Vite base path | `/changsha-3d-experience/` for production builds, `/` for `npm run dev` |
| Runtime base URL | `import.meta.env.BASE_URL`, exposed through `src/utils/assetUrl.js` |
| Cesium base URL | `window.CESIUM_BASE_URL = <base>cesium/` in `src/main.jsx`, plus a `CESIUM_BASE_URL` define in `vite.config.js` |
| Cesium static assets | `scripts/copy-cesium.mjs` copies `Assets`, `ThirdParty`, `Workers` and `Widgets` into `public/cesium/` before dev and build |
| Routing | Hash routes such as `#place/orange-isle`; no server-side route rewrites required |
| 404 page | `scripts/gen-404.mjs` writes `public/404.html` with the deployment base baked in; it redirects to the app root and preserves the hash |
| Jekyll | `public/.nojekyll` is included so GitHub Pages serves the files as-is |
| CI | Push to `main` or manual `workflow_dispatch`; lint, build, verify, upload, deploy |
| Secrets | Supplied at build time from GitHub Actions Secrets / Variables; no `.env` file is committed |

The build is fully static: `dist/index.html`, `dist/assets/`, `dist/cesium/`,
`dist/.nojekyll` and `dist/404.html`.

---

## 2. One-time repository setup

### 2.1 Push the repository

The project is not currently a Git repository in this workspace. Initialize it,
commit, and push to GitHub:

```bash
cd changsha-3d-experience
git init
git add .
git commit -m "Prepare Changsha 3D Experience for GitHub Pages"
git branch -M main
git remote add origin https://github.com/<your-user>/changsha-3d-experience.git
git push -u origin main
```

Before the first push, confirm that no real credentials are staged:

```bash
git status --short
git check-ignore -v .env .env.local
```

`.env`, `.env.*` and `*.local` are ignored; `.env.example` is intentionally
tracked. Never commit a populated `.env`, `.env.local`, `.env.production` or any
file containing a real token.

### 2.2 Enable GitHub Pages

1. Open the repository on GitHub.
2. Go to **Settings -> Pages**.
3. Under **Build and deployment -> Source**, choose **GitHub Actions**.
4. Do not choose "Deploy from a branch". The workflow publishes an artifact; it
   does not push a `gh-pages` branch.
5. If the repository is in an organization, make sure the `github-pages`
   environment is allowed to deploy from the `main` branch.

The first push to `main` starts the workflow. A manual run is available from
**Actions -> Deploy to GitHub Pages -> Run workflow**.

### 2.3 Confirm the repository name and base path

The workflow defaults the base path to the repository name:

```yaml
VITE_BASE_PATH: ${{ vars.VITE_BASE_PATH || format('/{0}/', github.event.repository.name) }}
```

For this repository, that produces `/changsha-3d-experience/`. This is required
because GitHub project pages are served from a subdirectory, not from the domain
root.

If you rename the repository, the workflow automatically follows the new name.
For local production builds after a rename, set the same value explicitly:

```bash
VITE_BASE_PATH=/new-repository-name/ npm run build
npm run preview
```

For a **user/organization site** such as `https://<user>.github.io/` (the
repository must be named `<user>.github.io`), set the repository variable
`VITE_BASE_PATH` to `/`. For a **custom domain**, set it to `/` as well and see
section 9.

---

## 3. Environment variables and GitHub configuration

The app reads three optional Vite variables:

| Variable | GitHub configuration | Purpose | Required? |
| --- | --- | --- | --- |
| `VITE_CESIUM_ION_TOKEN` | **Secret** | Cesium ion access for World Terrain and Cesium OSM Buildings | Optional |
| `VITE_GOOGLE_MAPS_API_KEY` | **Variable** | Google Photorealistic 3D Tiles | Optional |
| `VITE_AI_PROXY_URL` | **Variable** | HTTPS URL of your own server-side AI proxy | Optional |
| `VITE_BASE_PATH` | **Variable** | Overrides the deployment subpath | Optional |

The workflow passes all of these into `npm run build`. Vite inlines `VITE_*`
values into the JavaScript bundle. **They are public.** The Cesium token and the
Google key can be read by anyone who inspects the deployed site. This is expected
for browser map SDKs, but it means the credentials must be restricted.

### 3.1 Add the values in GitHub

1. Open the repository.
2. Go to **Settings -> Secrets and variables -> Actions**.
3. On the **Secrets** tab, click **New repository secret**:
   - Name: `VITE_CESIUM_ION_TOKEN`
   - Value: your restricted Cesium ion token.
4. On the **Variables** tab, click **New repository variable**:
   - `VITE_GOOGLE_MAPS_API_KEY` = your restricted Google Maps key.
   - `VITE_AI_PROXY_URL` = `https://your-proxy.example.com/api/chat` (optional).
   - `VITE_BASE_PATH` = `/changsha-3d-experience/` (optional; leave unset to use
     the repository name automatically).
5. Re-run the workflow, or push a new commit to `main`. Variables are read at
   build time; changing them does not affect an already deployed bundle until a
   new build runs.

If a value is not configured, the feature is disabled honestly:

- No Cesium token: the app uses **Imagery only** (Esri World Imagery) and explains
  that no 3D buildings are active. You can still switch to the OSM provider in the
  UI to try Cesium's built-in demo token, which is often expired or rate-limited.
- No Google key: Google 3D Tiles are unavailable and the UI says a key is required.
- No AI proxy: the assistant uses its local retrieval demo, or "bring your own
  key" mode in the browser. The site does not ship a model API key.

### 3.2 Local development

Copy the example and fill only the values you have:

```bash
cp .env.example .env.local
# edit .env.local
npm run dev
```

Vite loads `.env.local` automatically. Restart the dev server after changing it.
The app remains at `http://localhost:5173/` because development uses base `/`.

For a local production check, the same variables must be present in the shell or
in `.env.production.local`:

```bash
VITE_BASE_PATH=/changsha-3d-experience/ \
VITE_CESIUM_ION_TOKEN=... \
VITE_GOOGLE_MAPS_API_KEY=... \
npm run build
npm run preview
```

Do not put real values in `.env.example`, and do not commit `.env.local`.

---

## 4. Restrict the public tokens

### 4.1 Cesium ion token

1. Create a token at <https://ion.cesium.com/tokens>.
2. Restrict **Allowed origins** to the deployed site and local development:
   - `https://<your-user>.github.io`
   - `http://localhost:5173`
   - `http://localhost:4173`
3. Use the token only for the assets this app needs (World Terrain and OSM
   Buildings). Prefer a dedicated token rather than an account-wide token.
4. Rotate the token if it is abused. Because it is inlined in the bundle, deleting
   the GitHub secret does not remove it from old deployments; rebuild and redeploy
   after rotation.

The viewer sets `Cesium.Ion.defaultAccessToken` only when
`VITE_CESIUM_ION_TOKEN` is present. The app then requests:

- World Terrain: `CesiumTerrainProvider.fromIonAssetId(1)`
- OSM Buildings: `createOsmBuildingsAsync()`

### 4.2 Google Maps Platform key

1. In Google Cloud, enable **Map Tiles API** and attach billing.
2. Create an API key.
3. Under **API restrictions**, allow only **Map Tiles API**.
4. Under **Application restrictions -> HTTP referrers**, add:
   - `http://localhost:5173/*`
   - `http://localhost:4173/*`
   - `https://<your-user>.github.io/changsha-3d-experience/*`
5. Do not use an unrestricted key. Do not reuse a key that has access to other
   billable APIs.
6. If you use a custom domain, add that origin and remove any unused referrers.

The app sends the key both as a `key` query parameter and as an `X-Goog-Api-Key`
header through a Cesium `Resource`, so child tileset requests inherit it.

Google Photorealistic 3D Tiles coverage in Changsha has not been verified in this
repository because no key was available. Treat the provider as optional and test
it with your own restricted key before claiming photorealistic coverage.

### 4.3 AI proxy

`VITE_AI_PROXY_URL` must point at an HTTPS endpoint that:

- accepts requests from the GitHub Pages origin (CORS),
- holds the real model provider key server-side,
- validates and rate-limits requests,
- never returns the model key to the browser.

The proxy URL itself is public, so do not put a secret in the URL query string.
If you do not have a proxy, leave the variable unset.

### 4.4 Secrets are build outputs

Vite performs dead-code elimination and string inlining. A configured token is
present in `dist/assets/*.js` even if it is supplied as a GitHub Actions secret.
`scripts/verify-dist.mjs` scans the output for credential-shaped strings and
fails the workflow if it finds a key that is not part of the Cesium library. That
is a safety check, not a substitute for provider-side restrictions.

---

## 5. What the GitHub Actions workflow does

`.github/workflows/deploy.yml` runs on every push to `main` and on manual
dispatch:

1. **Checkout** with `actions/checkout@v7`.
2. **Node.js LTS** with `actions/setup-node@v7` and npm cache.
3. **`npm ci`** installs exactly the lockfile versions.
4. **`npm run lint`** runs ESLint.
5. **`npm run build`** runs `prebuild` (copy Cesium assets, generate 404.html),
   then the Vite production build with the base path and environment values.
6. **`npm run verify:dist`** checks the deployed bundle:
   - `dist/index.html` uses the expected base path,
   - all four Cesium runtime folders exist and are non-empty,
   - `CESIUM_BASE_URL` is compiled correctly,
   - every `assetUrl()` reference in `src/` exists in `dist/`,
   - CSS `url()` references resolve,
   - no `.env`, source maps, reports, screenshots, `node_modules` or build scripts
     leak into `dist/`,
   - no Google API key or project JWT is present in the built output.
7. **`actions/configure-pages@v6`** reads the Pages configuration.
8. **`actions/upload-pages-artifact@v5`** uploads `dist/`.
9. **`actions/deploy-pages@v5`** publishes the artifact to the `github-pages`
   environment.

Permissions are deliberately minimal:

```yaml
permissions:
  contents: read
  pages: write
  id-token: write
```

The workflow uses the `pages` concurrency group and does not cancel an in-progress
deployment, so two commits cannot publish at the same time.

The workflow does not use `gh-pages`, `peaceiris/actions-gh-pages`, a personal
access token, or a branch deployment. All publishing goes through the official
Pages artifact flow.

---

## 6. Base path, assets and Cesium

### 6.1 How the base path works

`vite.config.js` chooses:

- `npm run dev`: base `/`
- `npm run build` and `npm run preview`: base `/changsha-3d-experience/`
- any command with `VITE_BASE_PATH` set: that value, normalized with leading and
  trailing slashes

Vite rewrites the generated script, stylesheet and favicon URLs in `index.html`,
and rewrites CSS `url()` references. Runtime paths in JavaScript go through
`src/utils/assetUrl.js`, which prefixes `import.meta.env.BASE_URL`:

```js
assetUrl('/assets/landmarks/orange-isle.jpg')
// production:
// /changsha-3d-experience/assets/landmarks/orange-isle.jpg
```

Remote URLs, `data:` URIs and hash links are returned untouched. The CSS fallback
for the static globe is rewritten by Vite during the build, and the runtime globe
texture is set from `BASE_URL` in `src/main.jsx`.

### 6.2 Cesium runtime

Cesium needs four static folders at runtime. They cannot be bundled into the
JavaScript chunk. The build therefore runs:

```bash
node scripts/copy-cesium.mjs
```

which copies from `node_modules/cesium/Build/Cesium/` into `public/cesium/`:

```
public/cesium/Assets/
public/cesium/ThirdParty/
public/cesium/Workers/
public/cesium/Widgets/
```

Vite copies `public/` into `dist/`, so the deployed paths are:

```
<base>/cesium/Assets/...
<base>/cesium/ThirdParty/...
<base>/cesium/Workers/...
<base>/cesium/Widgets/...
```

`src/main.jsx` sets `window.CESIUM_BASE_URL = `${BASE_URL}cesium/`` before any
lazy-loaded Cesium module is evaluated. `vite.config.js` also defines the
`CESIUM_BASE_URL` identifier for Cesium's build. `npm run verify:dist` fails if
the folders are missing or if the compiled base is wrong.

`public/cesium/` is generated output. It is present in this working tree and is
safe to commit, but it can also be regenerated at any time with
`npm run cesium:assets`; `predev` and `prebuild` do this automatically. The
workflow always regenerates it after `npm ci`, so a fresh clone builds correctly.

### 6.3 Imagery, terrain and buildings

The viewer has three explicit providers:

| Provider | What loads | Credential |
| --- | --- | --- |
| Imagery only (default without keys) | Esri World Imagery; no buildings | None |
| Cesium OSM Buildings + World Terrain | Esri imagery, Cesium World Terrain, OSM building footprints | `VITE_CESIUM_ION_TOKEN` |
| Google Photorealistic 3D Tiles | Google photogrammetric mesh and textures | `VITE_GOOGLE_MAPS_API_KEY` |

Provider errors are shown in the UI. The app never silently substitutes generated
buildings for unavailable real data. The real provider path is exercised in the
full-screen showcase and in presentation mode.

---

## 7. Local production testing

Run these before every deployment:

```bash
npm ci
npm run lint
npm run build
npm run preview
```

The preview server prints:

```
http://localhost:4173/changsha-3d-experience/
```

Open that URL, not `http://localhost:4173/`; the root is intentionally not the
app when a project base path is configured.

### 7.1 Automated browser verification

With the preview server running in another terminal:

```bash
npm run verify:deploy
```

`scripts/verify-preview.mjs` launches headless Chrome (or reuses one on the
debug port), loads the production build at the deployed subpath and checks:

- the app mounts at `/changsha-3d-experience/`,
- every `<img>` decodes (including lazy-loaded images after scrolling),
- all **21 destination pages** open, contain content and load their hero image,
- `#place/hunan-museum` works after a full page reload,
- all **7 Experience Lab tabs** render content,
- presentation mode opens full-screen, advances with the keyboard and closes with
  Escape,
- the Cesium viewer boots, its canvas has a size, and static assets are requested
  from the `/cesium/` subpath,
- there are no HTTP errors, no HTML responses for asset requests, no uncaught
  exceptions and no console errors.

It writes screenshots to `deployment-screenshots/` and a JSON report to
`reports/deployment-verification.json`. Both are development artifacts and are
excluded from `dist/` by the build output rules.

Chrome is expected at the standard macOS or Linux path. If it is elsewhere:

```bash
CHROME_PATH="/path/to/chrome" npm run verify:deploy
```

### 7.2 Manual checks

1. Open the deployed URL and confirm the hero globe and city sections render.
2. Open **Explore** and confirm the Esri imagery layer appears.
3. If a Cesium token is configured, switch the provider to **Cesium OSM Buildings**
   and confirm terrain and building tiles load without an error banner.
4. If a Google key is configured, switch to **Google Photorealistic 3D** and confirm
   tiles load for a covered location.
5. Open several atlas cards directly by hash, e.g.
   `#place/orange-isle`, `#place/yuelu-academy`, `#place/hunan-museum`.
6. Reload the page while a destination is open; the page must reopen at that place.
7. Try an unknown path such as `/changsha-3d-experience/not-a-real-page` and confirm
   `404.html` redirects back to the app.
8. Open presentation mode, advance with `←` / `→`, open notes with `N`, and exit
   with `Esc`.
9. Confirm the footer source links and image credits open external pages.

---

## 8. Deploying

1. Commit and push to `main`.
2. Open **Actions -> Deploy to GitHub Pages**.
3. Wait for the `build` job (lint, build, verify) and the `deploy` job.
4. The deployment URL is shown in the `deploy` job and in the `github-pages`
   environment.
5. Open `https://<user>.github.io/<repo>/`.

If the workflow fails, the site is not updated. Fix the failing step and push
again. The previous successful deployment stays live while a new build runs.

To test a manual deployment without a new commit, use **Run workflow** on the
workflow page. It uses the same build and verification steps.

---

## 9. Custom domain, user site and repository rename

### Custom domain

1. Add your domain in **Settings -> Pages -> Custom domain**.
2. Create `public/CNAME` containing only the domain, e.g. `changsha.example.com`.
3. Configure DNS according to GitHub's instructions (apex `A`/`AAAA` records or a
   `CNAME` for `www`).
4. Set the repository variable `VITE_BASE_PATH` to `/` so assets are served from
   the domain root.
5. Add the custom domain to the Cesium allowed origins and Google HTTP referrers.
6. Rebuild and redeploy.

### User or organization site

A repository named `<user>.github.io` is served from the domain root. Set
`VITE_BASE_PATH=/` as a repository variable. The default repository-name fallback
would otherwise produce `/<user>.github.io>/`, which is wrong for this case.

### Renaming the project repository

- GitHub Actions: no change needed; the base path follows
  `github.event.repository.name`.
- Local builds: pass `VITE_BASE_PATH=/new-name/` or update the default in
  `vite.config.js` and `scripts/gen-404.mjs`.
- Update Cesium allowed origins and Google referrers.
- Old links to the previous Pages URL will stop working after the rename.

---

## 10. Routing, refresh and 404 behavior

The app uses hash navigation, not the History API:

```
https://<user>.github.io/changsha-3d-experience/#place/orange-isle
```

The fragment is never sent to the server, so a refresh always requests the same
`index.html`. Direct links, bookmarks and refreshes therefore work without a
server rewrite rule.

For an unknown path, GitHub Pages serves `404.html`. `scripts/gen-404.mjs` bakes
the build-time base into that file and redirects to the base root while preserving
the hash:

```js
location.replace(base + (location.hash || ''))
```

This means an old or truncated link still lands on the app. The 404 page is
regenerated by `prebuild`, so it always matches the current deployment path.

Do not switch to `BrowserRouter` / clean URLs unless you add a hosting rewrite
layer. GitHub Pages does not provide SPA fallback for project sites.

---

## 11. Security and repository hygiene

- `.env`, `.env.*` and `*.local` are ignored; only `.env.example` is tracked.
- Real credentials belong in GitHub Actions Secrets/Variables, never in source.
- `scripts/verify-dist.mjs` fails the CI build if `dist/` contains `.env` files,
  source maps, reports, screenshots, `node_modules` or build scripts, or if a
  Google API key or non-Cesium JWT appears in built text.
- The Cesium token and Google key are still public at runtime. Restrict them by
  origin/referrer and API, and rotate them if abused.
- The AI proxy must keep the model key server-side. Do not put a provider key in
  a `VITE_*` variable.
- The Pages deployment uses OIDC (`id-token: write`) and does not need a personal
  access token.
- `dist/` is generated and ignored by Git. Do not commit it; the workflow builds
  a fresh artifact from source.

---

## 12. Troubleshooting

### The site loads but every asset 404s

The build was made with the wrong base path. Check `dist/index.html`; script and
stylesheet URLs must start with `/changsha-3d-experience/`. Rebuild with:

```bash
VITE_BASE_PATH=/changsha-3d-experience/ npm run build
npm run verify:dist
```

Also check the repository variable `VITE_BASE_PATH` if it is set.

### The page is blank after deployment

Open the browser console and the Network tab. The usual cause is a base-path
mismatch or a stale deployment. Confirm the workflow ran the build you expect and
that `dist/index.html` references the deployed subpath. Check that
`.nojekyll` is present in the artifact.

### Cesium fails with 404s under `/cesium/Workers/`

- Confirm `dist/cesium/Workers/`, `Assets/`, `ThirdParty/` and `Widgets/` exist.
- Confirm `window.CESIUM_BASE_URL` is set before Cesium loads; it is assigned in
  `src/main.jsx`.
- Confirm `CESIUM_BASE_URL` in the built chunk matches the deployment base. Run
  `npm run verify:dist`.
- If a CSP blocks workers, allow `worker-src blob:` and the site origin.

### Cesium shows imagery but no buildings or terrain

No Cesium ion token is configured, so the app defaults to Imagery only. Add
`VITE_CESIUM_ION_TOKEN` as a GitHub secret (or `.env.local` for local builds),
restart/rebuild, and confirm the token's allowed origins include the deployed
site. Check the provider status banner for the exact error.

### Google 3D Tiles fail

Check, in order:

1. Map Tiles API enabled and billing active.
2. Key restricted to Map Tiles API.
3. HTTP referrer includes the exact Pages origin and path.
4. The key is present in the build that is deployed.
5. Google has coverage at the selected coordinate.

The UI reports the failure; it does not hide it behind generated geometry.

### The workflow fails at `configure-pages`

Enable Pages first: **Settings -> Pages -> Source: GitHub Actions**. If the
repository is in an organization, check that Actions is allowed to create the
`github-pages` environment and that the workflow has `pages: write` and
`id-token: write`.

### `npm ci` fails in Actions

`npm ci` requires `package-lock.json` to match `package.json`. Regenerate and
commit the lockfile locally:

```bash
npm install
git add package-lock.json
git commit -m "Update lockfile"
```

### `npm run preview` shows the wrong path

`vite preview` uses the production base path by design. Open the URL printed by
the command, including `/changsha-3d-experience/`. For a renamed repository or a
custom domain, build with the matching `VITE_BASE_PATH`.

### The 404 page redirects to the wrong repository

`public/404.html` is generated from `VITE_BASE_PATH`. Rebuild after changing the
path; do not hand-edit the generated file.

---

## 13. Deployment checklist

- [ ] Repository pushed to GitHub with `main` as the default branch.
- [ ] **Settings -> Pages -> Source** set to **GitHub Actions**.
- [ ] `VITE_CESIUM_ION_TOKEN` added as an Actions secret (optional).
- [ ] `VITE_GOOGLE_MAPS_API_KEY` added as an Actions variable (optional).
- [ ] `VITE_AI_PROXY_URL` added as an Actions variable (optional).
- [ ] Map credentials restricted by origin/referrer and API.
- [ ] No `.env` or real credentials tracked by Git.
- [ ] `npm run lint` passes.
- [ ] `npm run build` passes and `npm run verify:dist` reports all checks passed.
- [ ] `npm run preview` serves the app at the production subpath.
- [ ] `npm run verify:deploy` passes against the preview.
- [ ] The deployed site opens, all 21 destination pages work, all 7 Experience
      Lab tabs render, and presentation mode opens and closes.
- [ ] Cesium assets are requested from `<base>/cesium/` with no 404s.
- [ ] Unknown paths redirect through `404.html` back to the app.
