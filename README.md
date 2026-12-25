# CHANGSHA — THE LIVING 3D CITY

**A journey through 3,000 years of history, culture, food and innovation.**

An interactive digital city museum and Computer Science presentation project about Changsha, Hunan, China. The experience combines a real CesiumJS geospatial city, a searchable atlas of twenty-one places, a ten-dish food explorer, a culture gallery, a historical timeline, a Mawangdui museum experience, a one-day itinerary, a modern-city database, a grounded AI guide, classroom activities and a fifteen-scene presentation.

---

## Start

```bash
cd /Users/mehdiamer/changsha-3d-experience
npm install
npm run dev
```

Open the URL printed by Vite (normally `http://localhost:5173`).

| Command | What it does |
| --- | --- |
| `npm run dev` | Copies Cesium assets, starts Vite |
| `npm run build` | Copies Cesium assets, builds `dist/` |
| `npm run preview` | Serves the production build |
| `npm run lint` | ESLint |
| `npm run cesium:assets` | Re-copies Cesium runtime assets |
| `npm run images:fetch` | Re-downloads the free-license atlas photography |
| `npm run tiles:probe` | Probes Google Photorealistic 3D Tiles at ten Changsha destinations and writes `reports/google-coverage.json` |
| `npm run coverage:browser` | Captures five real-city screenshots and writes `reports/browser-coverage.json` (needs Chrome on port 9224) |
| `npm run models` | Regenerates the GLB assets used only by the fictional 2050 city |

> If a previous Vite process left a lock, start with `npm run dev -- --bypass-lock`.

### Deploying to GitHub Pages

Production hosting is already configured for a project repository at
`https://<user>.github.io/changsha-3d-experience/`. The workflow in
`.github/workflows/deploy.yml` lints, builds, verifies and deploys `dist/` on
every push to `main`.

See **[GITHUB_DEPLOYMENT.md](GITHUB_DEPLOYMENT.md)** for the one-time Pages
setup, the Actions secrets/variables, token restrictions, base-path rules,
custom domains and the full verification checklist.

---

## The experience

### 1. Hero — Enter Changsha
A real 3D globe with NASA-derived Earth textures, China/Hunan overlays and a cinematic start sequence. The globe is interactive; the hero opens the City Atlas or the 3D city.

### 2. City at a glance
Dated statistics with their reporting years: 2020 census population, municipal area, higher-education institutions and Global 500 presence.

### 3. 3D City — CesiumJS
The primary city engine is **CesiumJS**, not a hand-built low-poly scene. It renders:

- real satellite/aerial imagery (Esri World Imagery),
- real terrain (Cesium ion World Terrain),
- real OpenStreetMap building footprints and heights (Cesium OSM Buildings),
- real coordinates for the seven explorer landmarks,
- Earth curvature, atmosphere, fog, terrain depth testing, shadows and anti-aliasing.

Camera flights use per-landmark altitude, heading and pitch, with a latitude-corrected backward offset so the subject is framed in front of the camera. The viewer exposes a provider badge, an error/warning banner, and a debug panel showing the active provider, status, loaded tile count and live camera altitude/latitude/longitude.

**Google Photorealistic 3D Tiles** are supported when `VITE_GOOGLE_MAPS_API_KEY` is set. The key is sent both in the query and as an `X-Goog-Api-Key` header through a Cesium `Resource`, so child tiles inherit it. They are photogrammetric; Cesium OSM Buildings are not.

The viewer also has a dedicated **EXPLORE REAL CHANGSHA** showcase: a full-screen immersive viewer with ten landmark presets, five camera modes, heading/tilt controls, explicit provider switching, loading/error states, attribution and a debug panel. It is reachable from the navigation, from the 3D City section, and from presentation mode. Presentation scene 3 now runs a ten-step Earth → China → Hunan → Changsha → river → Orange Isle → centre → IFS → academy → return flight over real coordinates.

No generated buildings are substituted for missing real geometry. With neither a Google key nor a configured ion token, the honest default is **Imagery only**: real Esri satellite imagery, no invented buildings.

### 4. City Atlas — 21 destinations
A searchable, filterable database with a dedicated page for every entry:

| Category | Places |
| --- | --- |
| Nature & Geography | Xiangjiang River, Orange Isle, Yuelu Mountain, Aiwan Pavilion, Meixi Lake |
| History & Heritage | Yuelu Academy, Hunan Museum, Mawangdui, Tianxin Pavilion, Ancient City Walls, Jia Yi’s Former Residence, Kaifu Temple |
| Old City & Urban Life | Taiping Street, Pozi Street, Fire God Palace, Huangxing Road, Wuyi Square, Changsha IFS |
| Education | Hunan University, Central South University, Yuelu Academy · The Living Classroom |

Each page includes English/Chinese names, pinyin, coordinates, introduction, historical background, cultural significance, architecture/landscape, what visitors can see, facts, visitor guidance, related places, a gallery, a source list and a last-verified date. Pages are deep-linkable (`#place/orange-isle`). Browser speech narration reads the introduction and history where the browser supports it.

### 5. The Taste of Changsha — 10 dishes
A CSS-3D food stage with rotating plate and ingredient orbit, plus a detailed profile for each dish: ingredients, method, taste, cultural background, when locals eat it and where to find it. Filters cover street snacks, noodles, main dishes, sweets and preserved foods. A cuisine comparison explains how Hunan differs from Sichuan and Cantonese cooking.

Dishes: stinky tofu, spicy crayfish, Changsha rice noodles, fried pork with chilli, steamed fish head with chopped chilli, tangyou baba, gua liang fen, zimei tuanzi, red-braised pork, laba beans and preserved foods.

### 6. The Soul of Hunan — culture
Ten cultural elements: Huxiang culture, Hunan flower-drum opera, Xiang opera, Xiang embroidery, traditional handicrafts, Changsha speech, traditional markets, temple fairs, local customs and traditional architecture. Each includes Chinese terminology with pinyin, an English explanation, a photograph and sources.

### 7. History and Mawangdui
A ten-moment interactive timeline from pre-Qin Changsha to the contemporary city. A separate Mawangdui museum experience covers the three Western Han tombs, Xin Zhui, the T-shaped silk painting, lacquerware, textiles and manuscripts, with a clear statement that representative object photographs are not photographs of the specific Mawangdui pieces.

### 8. One Day in Changsha
Four parts — morning, midday, afternoon, evening — with a zoomed route map, real coordinates, estimated travel time and mode, a short narration for every stop, and links to the full place pages. It is explicitly a suggested route, not live navigation.

### 9. Modern Changsha
Dated statistics, economy and technology sectors, transport (metro, high-speed rail, airport, maglev, river crossings), universities and daily life. Every figure keeps its reporting year.

### 10. Interactive map
All twenty-one atlas locations plotted from real coordinates. Close markers are nudged apart for legibility; the coordinates remain exact.

### 11. Era comparison and 2050
The existing three-era comparison (Historic / Modern / 2050) and the fictional AI-generated 2050 concept are preserved and clearly labelled. The Three.js city world is confined to the explicitly fictional 2050 mode; it is never used as the real city.

### 12. AI city guide
A grounded demo assistant with citations, built from the same content database used by the Atlas, Food, Culture, History and Modern sections (84 entries). It returns related entries and source links, and never invents a statistic. Optional modes:

- **Secure backend** via `VITE_AI_PROXY_URL` (the browser never handles a secret).
- **Bring your own key** for an OpenAI-compatible endpoint; the key stays in browser local storage.

A searchable knowledge-base panel in the same section queries the full database.

### 13. Classroom activities
- Landmark discovery challenge with five clue-based questions and explanations.
- Audience voting with live percentages and reset.
- The original quiz with explanations, QR access and the then/now comparison remain.

### 14. Presentation mode
Fifteen scenes designed for roughly **15–18 minutes**, with speaker notes, citations, expandable detail, keyboard navigation, fullscreen, progress and dots:

1. The Journey Begins
2. Discover Changsha
3. Geography and the Xiangjiang River (live Cesium)
4. A City with 3,000 Years of History
5. Ancient Changsha and Mawangdui
6. Yuelu Academy and Education
7. Nature and Famous Attractions
8. Museums and Cultural Heritage
9. The Taste of Changsha
10. Traditional Streets and Local Life
11. Art, Opera and Hunan Traditions
12. Modern Changsha and Technology
13. Transportation and Economic Development
14. A Day in Changsha
15. Conclusion: Why Changsha Matters

Keyboard: `←` / `→` / space to navigate, `N` notes, `D` detail, `F` fullscreen, `Esc` exit.

The presentation is a **fixed full-viewport overlay** with a high z-index: clicking Present unmounts the website navigation immediately and starts at scene 1. Browser fullscreen is requested after the first painted frame and stays optional — the overlay works without it. Each scene uses a distinct cinematic layout (full-bleed photography, live globe, real Cesium flight, animated timeline, museum vitrine, architectural split, photo galleries, food mosaic, data composition, transport network, day journey, closing title) rather than a card template. The next scene's images are preloaded, and there is an image fallback.

Presenter notes are hidden by default. When opened with `N`, they occupy a dedicated side panel instead of covering the visual, and contain a full script, additional facts, suggested time and source references. Controls auto-hide after three seconds and reappear on pointer movement. Transitions respect `prefers-reduced-motion`. Screenshots of five actual slides are in `presentation-screenshots/`.

### 15. Experience Lab — seven premium interactions
A single **Experiences** navigation item opens a tabbed lab. The presentation also has an **Experiences** button that exits the slides and jumps straight to the lab.

| Tab | What it does | Honest limitation |
| --- | --- | --- |
| 360° Tours | Drag/touch orbit of real Cesium geography around four landmarks, with numbered educational hotspots. | A geographic orbit, **not** a photographic panorama. No licensed equirectangular panorama was verified. |
| Soundscape | Four opt-in ambient environments generated with the Web Audio API; volume, mute and pause. | Original synthesis, **not** field recordings. Never autoplays. |
| Virtual Museum | Five Mawangdui objects with rotatable, zoomable 3D reconstructions, photography, context and credits. | Artistic reconstructions, **not** scans of museum artefacts. |
| Cooking | Four dishes with staged preparation animations, ingredients, timing and cultural stories. | Original animated diagrams, **not** licensed video footage. |
| You Are the Director | QR code for an audience voting page, live results between tabs, teacher control, auto-fly to the winner and automatic information panel. | Local BroadcastChannel/localStorage demo; no server or external survey service. |
| Speak Like a Local | Chinese characters, pinyin, English translation and button-triggered Mandarin pronunciation. | Uses the browser's installed voice; falls back gracefully when none exists. |
| A Day in 90 Seconds | Eight-beat sunrise-to-night sequence with play, pause, scrub and a live Cesium beat. | Stills from the credited registry; the 3D beat uses real imagery and OSM buildings. |

All content lives in `src/data/experiences.js`, separate from the UI. Every module states what is real, reconstructed or unavailable. Real screenshots of all seven modules are in `experience-screenshots/`.

---

## Geospatial providers and credentials

Copy `.env.example` to `.env`. No key is hardcoded in `src/`.

```bash
VITE_AI_PROXY_URL=
VITE_GOOGLE_MAPS_API_KEY=
VITE_CESIUM_ION_TOKEN=
```

| Provider | What renders | Requirement |
| --- | --- | --- |
| Google Photorealistic 3D Tiles | Photogrammetric mesh + photographic textures | Map Tiles API enabled, billing active, key restricted |
| Cesium OSM Buildings + World Terrain | Real imagery, terrain and OSM building footprints/heights — **not photogrammetric** | Configured `VITE_CESIUM_ION_TOKEN` |
| Imagery only | Esri imagery, no 3D buildings; UI shows a warning and the reason | None — this is the shipped default without keys |

### Google Maps Platform setup

1. Enable **Map Tiles API** in Google Cloud and attach billing.
2. Create an API key.
3. Restrict it by **HTTP referrer** to your origins.
4. Restrict it by **API** to Map Tiles API.
5. Set `VITE_GOOGLE_MAPS_API_KEY` and restart Vite.
6. Run `npm run tiles:probe`. It checks the root tileset **and** child tileset manifests at ten Changsha destinations (city centre, Orange Isle, Wuyi Square, IFS, Yuelu Academy, Yuelu Mountain, Hunan Museum, Taiping Street, Tianxin Pavilion, Fire God Palace), then writes `reports/google-coverage.json`.
7. Run `npm run coverage:browser` with a debugging Chrome instance to capture five real close-up screenshots and write `reports/browser-coverage.json`.

A root-bounds result does not prove building detail. Global terrain coverage does not imply global photogrammetric coverage. **Google coverage over Changsha has not been verified in this repository** because no key was available: `reports/google-coverage.json` records `NO_CREDENTIAL` and `COVERAGE_NOT_VERIFIED` for all ten destinations. The shipped default is Imagery only. If Google tiles fail, the app shows the reason and explicit fallback buttons; it never silently replaces them with generated geometry.

### Cesium ion

`VITE_CESIUM_ION_TOKEN` is optional but recommended for OSM Buildings and World Terrain. Create a token at <https://ion.cesium.com/tokens> and restrict its origins. Without it, CesiumJS uses its built-in demo token, which is frequently expired or rate-limited; the app therefore defaults to Imagery only and explains why. OSM Buildings are always labelled as **not photogrammetric**.

---

## Content architecture

```
src/
  data/
    atlas.js         21 destinations, coordinates, narrative fields, sources
    food.js          10 dish profiles + cuisine comparison
    culture.js       10 cultural elements with terminology
    history.js       timeline + Mawangdui artifacts
    itinerary.js     four-part day route with narration
    modern.js        dated statistics, sectors, transport, universities, daily life
    presentation.js  15 scenes, notes, citations, durations
    knowledge.js     search index + grounded answer function
    images.js        image registry with credits, licenses and source pages
    sources.js       central source registry + last-verified date
  components/        Atlas, DestinationPage, FoodExplorer, CultureGallery,
                     HistoryExperience, DayItinerary, ModernChangsha,
                     AIAssistant, ClassroomFeatures, PresentationMode, …
  geo/               Cesium viewer, provider config, two-mode wrapper
  city/              Three.js city used only by the fictional 2050 mode
public/assets/
  landmarks/         Seven Wikimedia Commons landmark photographs
  atlas/             Free-license Pexels photography for the atlas, food and culture
  models/            GLB assets for the fictional city
scripts/             Cesium asset copy, image fetch, tile probe, GLB generator
```

Content is deliberately separated from UI so it can be expanded or translated without touching components.

---

## Images, sources and honesty

- Seven landmark photographs come from Wikimedia Commons; each page links its file page.
- Atlas, food and culture photography comes from Pexels under the Pexels License; each image has a photographer credit and source page in `src/data/images.js` and in the UI.
- Where a verified free photograph of the exact site was unavailable (for example Tianxin Pavilion, Kaifu Temple, Aiwan Pavilion, some food preparations), the caption says so and identifies the image as context or representative. No photograph is mislabelled as a different place.
- Mawangdui object cards use representative Han-era museum objects and state clearly that they are not the specific Mawangdui pieces. The Hunan Museum is linked as the authoritative collection.
- No video, audio or 360-degree imagery is bundled because no appropriately licensed material was available. Narration uses the browser’s speech synthesis; the text is always visible.
- No interior photogrammetric scan of a landmark was available. The 3D view is the real geospatial city around the site, not a fabricated interior. This is a stated limitation, not a hidden substitution.
- The 2050 image, the Three.js city and any AI reconstruction are labelled as fictional or reconstructions.

Sources are registered in `src/data/sources.js` with a last-verified date and linked inside the relevant pages. Starting points include the Hunan Government, Hunan Department of Culture and Tourism, Hunan Museum, Yuelu Academy, Hunan University, Central South University, OpenStreetMap, Wikimedia Commons and Pexels.

---

## Performance and reliability

- Cesium viewer and era comparison are lazy-loaded and code-split.
- Tilesets use `maximumScreenSpaceError`, dynamic screen-space error and moving-cull settings for classroom laptops.
- Ion terrain (10 s) and OSM buildings (15 s) requests are wrapped in timeouts so a stalled network cannot hang the loader.
- WebGL availability is checked; error boundaries wrap the globe, viewer, destination pages and presentation.
- Presentation scenes mount their Cesium viewer only while on screen.
- Images are lazy-loaded; the atlas photography is compressed to roughly 1600 px wide.
- Device pixel ratio, shadow distance and MSAA are capped for projector readability.

---

## Verification performed

- `npm run lint` — clean.
- `npm run build` — succeeds. The large Cesium chunk warning is expected; the viewer is lazy-loaded.
- Full end-to-end browser pass at 1440×900 and 390×844, with **0 JavaScript errors** and no horizontal overflow:
  - 16 named sections mounted; 0 broken images on the page;
  - atlas search returns the correct places (e.g. “Mawangdui” → Hunan Museum, Mawangdui Han Tombs);
  - **all 21 destination pages** opened individually: each has 7 content sections, coordinates, working sources, a narration control and 0 broken images;
  - **all 10 food profiles** opened with ingredients and intact photography;
  - 10 culture entries, 10 history eras, 5 Mawangdui artefacts, 4 itinerary parts (12 stops) and 4 modern-city tabs all cycle correctly;
  - 21 map markers open the matching destination page;
  - AI guide answers return grounded text with 3–4 source links and related entries;
  - the landmark challenge and audience voting both respond;
  - **all 15 presentation scenes** render with visuals and citations; notes, expandable detail and exit work;
  - Cesium canvas mounts with `CESIUM OSM BUILDINGS · LIVE`; flying to Yuelu Academy shows real satellite imagery with extruded OSM buildings and no error banner;
  - mobile presentation header, title, dots and footer fit at 390px.
- Cinematic presentation pass on the production build at 1920×1080 and 1440×900, plus a 390×844 mobile fallback:
  - Present opens scene 1 in a fixed `10000`-z-index overlay with no website navigation; measured first-frame time in the production build was about 190 ms;
  - all 15 scenes render a distinct cinematic layout, 0 broken images and 0 JavaScript errors;
  - scene 3's Cesium flight frames the Xiangjiang River and real 3D buildings with `CESIUM OSM BUILDINGS · LIVE`;
  - `←`, `→`, space, `N`, `D`, `F` and `Esc` all work; notes contain a script, facts, timing and sources for all 15 scenes and never overlap the visual; controls auto-hide and reappear on pointer movement;
  - exiting returns to the normal website with navigation intact.
- Experience Lab pass in a real browser at 1920×1080 and 390×844, with **0 JavaScript errors**:
  - navigation link and all seven tabs mount; each module renders without horizontal overflow;
  - 360 tours mount the Cesium canvas, expose three hotspots and open educational hotspot cards;
  - soundscape play/pause, mute and volume work; audio starts only on an explicit click;
  - the museum shows a rotatable 3D reconstruction with a `NOT A SCAN` label, five selectable objects, photography and sources;
  - cooking advances through preparation stages and switches dishes;
  - the Director QR opens a working audience page in a second tab; votes sync live; teacher-selected and automatic flights both reach the correct destination and open its information page;
  - pronunciation buttons work with the installed Mandarin voice; the 90-second sequence plays, scrubs and mounts the real Cesium viewer on its city beat;
  - the presentation's Experiences button exits the overlay and lands directly on the lab.
- Geospatial upgrade pass: `npm run tiles:probe` returns `NO_CREDENTIAL` and writes ten `COVERAGE_NOT_VERIFIED` destination records; `npm run coverage:browser` captured five real imagery screenshots with an honest `IMAGERY ONLY | LIMITED` badge and 0 JavaScript errors. The showcase mounts all ten presets, five camera modes, heading/tilt controls, explicit provider switching, a clear Google failure message with fallback buttons, and the presentation's ten-step flight sequence. `npm run lint` and `npm run build` pass.

---

## Known limitations

- **OSM geometry is not photogrammetry.** The default real layer is accurate in location and footprint, not surface detail.
- **Google coverage in Changsha is unverified here.** Test with a key before claiming photorealism.
- Only seven places have authored Cesium camera flights; other atlas places use the schematic locator and their detail pages.
- There are no licensed photographic 360° panoramas or field audio recordings in the build. The Experience Lab provides real Cesium geographic orbits and original Web Audio synthesis instead, and labels both clearly. Museum 3D objects are simple artistic reconstructions, not scans.
- Some photographs are representative context images and are labelled as such.
- The one-day route uses estimated travel times, not live transit directions.
- The AI demo is retrieval-based, not a language model; external modes require configuration.
- Fullscreen and clipboard actions can be blocked by browser policy.
- The production bundle is large because CesiumJS is large; it is split out of the initial load.
