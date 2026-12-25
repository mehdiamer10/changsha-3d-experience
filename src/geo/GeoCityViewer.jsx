import { useCallback, useEffect, useRef, useState } from 'react'
import * as Cesium from 'cesium'
import {
  AlertTriangle, Compass, Globe2, Layers3, LoaderCircle, MapPin,
  Maximize2, RotateCcw, SlidersHorizontal,
} from 'lucide-react'
import {
  CAMERA_MODES, CESIUM_ION_TOKEN, CHANGSHA, GEO_SEQUENCE, GOOGLE_MAPS_API_KEY, GOOGLE_TILES_ROOT,
  LANDMARK_FLIGHTS, PROVIDERS, preferredProvider,
} from './geoConfig.js'
import { CITY_LANDMARKS } from '../city/cityData.js'

const NOOP = () => {}

const ESRI_IMAGERY_URL =
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'

function addEsriImagery(viewer) {
  const layer = viewer.imageryLayers.addImageryProvider(
    new Cesium.UrlTemplateImageryProvider({
      url: ESRI_IMAGERY_URL,
      maximumLevel: 19,
      credit: new Cesium.Credit('Imagery © Esri, Maxar, Earthstar Geographics'),
    }),
  )
  layer.brightness = 0.95
  layer.contrast = 1.06
  layer.saturation = 0.92
  return layer
}

export default function GeoCityViewer({
  provider = preferredProvider(),
  focusId = null,
  focusNonce = 0,
  autoIntro = false,
  showMarkers = true,
  onSelectLandmark = NOOP,
  onStatus = NOOP,
  compact = false,
  cameraMode = null,
  onProviderChange = NOOP,
}) {
  const [activeProvider, setActiveProvider] = useState(provider)
  const containerRef = useRef(null)
  const viewerRef = useRef(null)
  const tilesetRef = useRef(null)
  const tileCountRef = useRef(0)
  const selectRef = useRef(onSelectLandmark)
  const introTimers = useRef([])
  const lastStatusUpdate = useRef(0)
  const [status, setStatus] = useState({
    state: 'loading',
    provider,
    message: 'Initialising geospatial renderer…',
    tiles: 0,
    height: 0,
  })
  const statusStateRef = useRef(status)
  const [debugOpen, setDebugOpen] = useState(false)
  const [failedTiles, setFailedTiles] = useState(0)
  const [heading, setHeading] = useState(25)
  const [pitch, setPitch] = useState(-45)
  const [mode, setMode] = useState(cameraMode || '')

  useEffect(() => { selectRef.current = onSelectLandmark }, [onSelectLandmark])
  const onStatusRef = useRef(onStatus)
  useEffect(() => { onStatusRef.current = onStatus }, [onStatus])

  const switchProvider = useCallback((next) => {
    setActiveProvider(next)
    onProviderChange?.(next)
  }, [onProviderChange])
  const publish = useCallback((next) => {
    const merged = { ...statusStateRef.current, ...next }
    statusStateRef.current = merged
    setStatus(merged)
    onStatusRef.current?.(merged)
  }, [])

  // Create the Cesium viewer once.
  useEffect(() => {
    if (!containerRef.current || viewerRef.current) return undefined
    if (CESIUM_ION_TOKEN) Cesium.Ion.defaultAccessToken = CESIUM_ION_TOKEN

    let viewer
    try {
      viewer = new Cesium.Viewer(containerRef.current, {
        animation: false,
        timeline: false,
        baseLayerPicker: false,
        geocoder: false,
        homeButton: false,
        sceneModePicker: false,
        navigationHelpButton: false,
        fullscreenButton: false,
        infoBox: false,
        selectionIndicator: false,
        baseLayer: false,
        shouldAnimate: true,
        targetFrameRate: 60,
      })
    } catch (error) {
      publish({ state: 'error', message: `WebGL/Cesium failed to start: ${error.message}` })
      return undefined
    }

    viewerRef.current = viewer
    viewer.scene.globe.enableLighting = true
    viewer.scene.globe.depthTestAgainstTerrain = true
    viewer.scene.skyAtmosphere.show = true
    viewer.scene.skyAtmosphere.brightnessShift = 0.05
    viewer.scene.fog.enabled = true
    viewer.scene.fog.density = 0.00035
    viewer.scene.highDynamicRange = false
    viewer.scene.postProcessStages.fxaa.enabled = true
    viewer.scene.msaaSamples = 4
    viewer.scene.shadowMap.enabled = true
    viewer.scene.shadowMap.maximumDistance = 8000
    viewer.scene.shadowMap.softShadows = true
    viewer.scene.shadowMap.darkness = 0.45
    viewer.scene.light.intensity = 1.5
    viewer.scene.light.color = Cesium.Color.fromCssColorString('#fff4e2')
    viewer.scene.globe.baseColor = Cesium.Color.fromCssColorString('#16283a')
    viewer.scene.globe.maximumScreenSpaceError = 16
    viewer.scene.screenSpaceCameraController.enableCollisionDetection = true

    // The scene clock must keep running: Cesium drives camera flights from
    // clock time, and a frozen clock permanently blocks flyTo. The sun angle is
    // therefore fixed with an explicit DirectionalLight instead of by clock.
    viewer.clock.currentTime = Cesium.JulianDate.fromIso8601('2026-06-21T09:30:00Z')
    viewer.clock.shouldAnimate = true
    viewer.clock.clockStep = Cesium.ClockStep.SYSTEM_CLOCK_MULTIPLIER
    viewer.scene.globe.enableLighting = true
    viewer.scene.light = new Cesium.DirectionalLight({
      direction: new Cesium.Cartesian3(0.42, -0.55, -0.72),
      color: Cesium.Color.fromCssColorString('#fff4e6'),
      intensity: 3.2,
    })
    viewer.resolutionScale = Math.min(window.devicePixelRatio || 1, 1.5)
    viewer.camera.setView({
      destination: Cesium.Cartesian3.fromDegrees(CHANGSHA.lon, CHANGSHA.lat, 18000000),
    })

    const handler = viewer.screenSpaceEventHandler
    handler.setInputAction((movement) => {
      const picked = viewer.scene.pick(movement.position)
      const id = picked?.id?.id
      if (id && CITY_LANDMARKS.some((item) => item.id === id)) selectRef.current?.(id)
    }, Cesium.ScreenSpaceEventType.LEFT_CLICK)

    const onPostRender = () => {
      if (performance.now() - lastStatusUpdate.current < 180) return
      lastStatusUpdate.current = performance.now()
      const height = viewer.camera.positionWC
        ? Cesium.Cartographic.fromCartesian(viewer.camera.positionWC)?.height || 0
        : 0
      const carto = viewer.camera.positionCartographic
      const merged = {
        ...statusStateRef.current,
        height,
        lon: Cesium.Math.toDegrees(carto.longitude),
        lat: Cesium.Math.toDegrees(carto.latitude),
        tiles: tileCountRef.current,
      }
      statusStateRef.current = merged
      setStatus(merged)
    }
    viewer.scene.postRender.addEventListener(onPostRender)

    return () => {
      introTimers.current.forEach(clearTimeout)
      viewer.scene.postRender.removeEventListener(onPostRender)
      viewer.destroy()
      viewerRef.current = null
      tilesetRef.current = null
    }
  }, [publish])

  // Load the active data provider. Failures are shown, never silently replaced by art.
  useEffect(() => {
    const viewer = viewerRef.current
    if (!viewer) return undefined
    let cancelled = false

    const clearTiles = () => {
      if (tilesetRef.current) {
        viewer.scene.primitives.remove(tilesetRef.current)
        tilesetRef.current = null
      }
      viewer.imageryLayers.removeAll()
      tileCountRef.current = 0
    }

    const withTimeout = (promise, ms, label) => Promise.race([
      promise,
      new Promise((_, reject) => setTimeout(() => reject(new Error(`${label} timed out after ${ms / 1000}s`)), ms)),
    ])

    const load = async () => {
      clearTiles()
      setFailedTiles(0)
      publish({
        state: 'loading',
        provider: activeProvider,
        tiles: 0,
        message: `Loading ${PROVIDERS[activeProvider]?.name || activeProvider}…`,
      })

      try {
        if (activeProvider === 'google') {
          if (!GOOGLE_MAPS_API_KEY) {
            throw new Error('VITE_GOOGLE_MAPS_API_KEY is not configured. Add it to .env and restart Vite.')
          }
          // A Cesium Resource propagates the key to the root AND to every
          // child tileset/tile request. Passing `headers` to fromUrl alone
          // does not reliably reach child resources.
          const resource = new Cesium.Resource({
            url: GOOGLE_TILES_ROOT,
            queryParameters: { key: GOOGLE_MAPS_API_KEY },
            headers: { 'X-Goog-Api-Key': GOOGLE_MAPS_API_KEY },
          })
          const tileset = await withTimeout(Cesium.Cesium3DTileset.fromUrl(resource, {
            showCreditsOnScreen: true,
            maximumScreenSpaceError: 12,
            dynamicScreenSpaceError: true,
            cullRequestWhileMoving: true,
            cullRequestsWhileMovingMultiplier: 2,
            preloadWhenHidden: true,
          }), 25000, 'Google root tileset')
          if (cancelled) return
          tileset.tileLoad.addEventListener(() => { tileCountRef.current += 1 })
          tileset.tileFailed.addEventListener(() => setFailedTiles((value) => value + 1))
          tilesetRef.current = tileset
          viewer.scene.primitives.add(tileset)
          viewer.scene.globe.show = false
          publish({
            state: 'ready',
            message: 'Google Photorealistic 3D Tiles streamed. Coverage must be confirmed at each destination before calling it photorealistic.',
          })
          return
        }

        viewer.scene.globe.show = true
        addEsriImagery(viewer)

        if (activeProvider === 'cesium-osm') {
          let terrainNote = 'World Terrain active'
          try {
            const terrain = await withTimeout(Cesium.CesiumTerrainProvider.fromIonAssetId(1), 10000, 'World Terrain')
            if (cancelled) return
            viewer.scene.terrainProvider = terrain
          } catch {
            viewer.scene.terrainProvider = new Cesium.EllipsoidTerrainProvider()
            terrainNote = 'World Terrain unavailable — ellipsoid terrain used'
          }
          const buildings = await withTimeout(Cesium.createOsmBuildingsAsync(), 15000, 'Cesium OSM Buildings')
          if (cancelled) return
          buildings.maximumScreenSpaceError = 8
          buildings.dynamicScreenSpaceError = true
          buildings.cullRequestWhileMoving = true
          buildings.cullRequestsWhileMovingMultiplier = 2
          // The silhouette style renders correctly on most GPUs but produces
          // striped artefacts under software WebGL, so the tileset's own
          // material is kept here.
          buildings.tileLoad.addEventListener(() => { tileCountRef.current += 1 })
          buildings.tileFailed.addEventListener(() => setFailedTiles((value) => value + 1))
          tilesetRef.current = buildings
          viewer.scene.primitives.add(buildings)
          publish({
            state: 'ready',
            message: `Cesium OSM Buildings active · ${terrainNote}. Footprints and heights are real; surfaces are NOT photogrammetric.`,
          })
          return
        }

        viewer.scene.terrainProvider = new Cesium.EllipsoidTerrainProvider()
        publish({
          state: 'warning',
          message: 'Imagery only — no Google key or configured ion token. Real imagery is active; no buildings are substituted. Set VITE_GOOGLE_MAPS_API_KEY or VITE_CESIUM_ION_TOKEN to enable 3D buildings.',
        })
      } catch (error) {
        if (cancelled) return
        clearTiles()
        publish({
          state: 'error',
          provider: activeProvider,
          reason: error.message,
          message: `${PROVIDERS[activeProvider]?.short || activeProvider} failed: ${error.message}`,
        })
      }
    }

    load()
    return () => { cancelled = true }
  }, [activeProvider, publish])

  // Landmark markers at real coordinates.
  useEffect(() => {
    const viewer = viewerRef.current
    if (!viewer || !showMarkers) return undefined
    const entities = CITY_LANDMARKS.map((landmark) => viewer.entities.add({
      id: landmark.id,
      position: Cesium.Cartesian3.fromDegrees(landmark.lon, landmark.lat, 28),
      point: {
        pixelSize: 9,
        color: Cesium.Color.fromCssColorString('#ffd166'),
        outlineColor: Cesium.Color.fromCssColorString('#06111f'),
        outlineWidth: 2,
        disableDepthTestDistance: Number.POSITIVE_INFINITY,
      },
      label: {
        text: `${landmark.name}  ${landmark.chinese}`,
        font: '600 12px "DM Sans", sans-serif',
        fillColor: Cesium.Color.fromCssColorString('#eaf4ff'),
        outlineColor: Cesium.Color.fromCssColorString('#04101c'),
        outlineWidth: 3,
        style: Cesium.LabelStyle.FILL_AND_OUTLINE,
        pixelOffset: new Cesium.Cartesian2(0, -22),
        distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0, 12000),
        disableDepthTestDistance: Number.POSITIVE_INFINITY,
      },
    }))
    return () => {
      if (viewer.isDestroyed()) return
      entities.forEach((entity) => viewer.entities.remove(entity))
    }
  }, [showMarkers])

  const flyTo = useCallback((target, duration = 2.8) => {
    const viewer = viewerRef.current
    if (!viewer || !target) return
    const heading = Cesium.Math.toRadians(target.heading || 0)
    const pitch = Cesium.Math.toRadians(target.pitch || -45)
    const height = target.height || 800

    // Close-range flights pull the camera back along the view direction so the
    // landmark sits in front of it. Wide "look at a place" flights (the intro
    // sequence) keep the camera directly above the target instead.
    let camLon = target.lon
    let camLat = target.lat
    let camHeight = height

    if (target.offset !== false && height < 20000) {
      // Keep the camera close enough that the landmark fills the frame: the
      // offset is a fraction of the altitude, not a multiple of it.
      const distance = height * 0.85
      const horizontal = Math.cos(pitch) * distance
      const metresPerDegLat = 111320
      // Longitude degrees are shorter than latitude degrees away from the equator.
      const metresPerDegLon = metresPerDegLat * Math.cos(Cesium.Math.toRadians(target.lat))
      camLon = target.lon - (Math.sin(heading) * horizontal) / metresPerDegLon
      camLat = target.lat - (Math.cos(heading) * horizontal) / metresPerDegLat
      camHeight = height - (Math.sin(pitch) * distance)
    }

    // Cancel any flight that is still running. Without this, an in-flight
    // intro animation completes afterwards and drags the camera away from the
    // landmark the visitor just chose.
    if (viewer.camera._flight) {
      viewer.camera.cancelFlight()
    }

    viewer.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(camLon, camLat, Math.max(camHeight, 120)),
      orientation: {
        heading,
        pitch,
        roll: 0,
      },
      duration,
      easingFunction: Cesium.EasingFunction.QUADRATIC_IN_OUT,
    })
  }, [])

  // Cinematic Earth → China → Hunan → Changsha introduction. It runs once per
  // provider load and never restarts, otherwise its timer chain keeps issuing
  // new flights that cancel the visitor's landmark flights.
  const introStarted = useRef(false)
  const introCancelled = useRef(false)
  useEffect(() => {
    if (!autoIntro || !viewerRef.current || status.state === 'loading') return undefined
    if (introStarted.current) return undefined
    introStarted.current = true
    const steps = [
      { lon: 112.9388, lat: 28.2282, height: 9000000, heading: 0, pitch: -90, offset: false },
      { lon: 104.2, lat: 35.5, height: 2400000, heading: 0, pitch: -70, offset: false },
      { lon: 111.7, lat: 27.6, height: 420000, heading: 10, pitch: -55, offset: false },
      { lon: 112.9388, lat: 28.2282, height: 4200, heading: 25, pitch: -50, offset: false },
    ]
    introTimers.current.forEach(clearTimeout)
    introTimers.current = []
    steps.forEach((step, index) => {
      introTimers.current.push(setTimeout(() => {
        // Stop the chain if the visitor has already chosen a landmark.
        if (introCancelled.current) return
        flyTo(step, index === 0 ? 0.2 : 3.2)
      }, index * 3100))
    })
    return () => introTimers.current.forEach(clearTimeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoIntro, activeProvider, flyTo])

  // Dedicated camera flight when a landmark is selected elsewhere in the app.
  // It also cancels the intro sequence so the two never fight over the camera.
  useEffect(() => {
    if (!focusId || !focusNonce) return
    const target = LANDMARK_FLIGHTS.find((item) => item.id === focusId)
      || GEO_SEQUENCE.find((item) => item.id === focusId)
      || CITY_LANDMARKS.find((item) => item.id === focusId)
    if (!target) return
    introCancelled.current = true
    introTimers.current.forEach(clearTimeout)
    introTimers.current = []
    flyTo({
      lon: target.lon,
      lat: target.lat,
      height: target.height || 420,
      heading: target.heading || 20,
      pitch: target.pitch || -38,
    }, 3)
  }, [focusId, focusNonce, flyTo])

  // Five named camera modes used by the toolbar and the showcase.
  useEffect(() => {
    if (!cameraMode) return
    const mode = CAMERA_MODES.find((item) => item.id === cameraMode)
    if (!mode) return
    introCancelled.current = true
    introTimers.current.forEach(clearTimeout)
    introTimers.current = []
    const orientationTimer = setTimeout(() => {
      setHeading(mode.heading)
      setPitch(mode.pitch)
    }, 0)
    flyTo({ ...mode, offset: false }, mode.duration || 3)
    return () => clearTimeout(orientationTimer)
  }, [cameraMode, flyTo])

  const providerInfo = PROVIDERS[activeProvider] || PROVIDERS.imagery
  const heightKm = status.height ? `${(status.height / 1000).toFixed(2)} km` : '—'

  const applyOrientation = useCallback((nextHeading, nextPitch) => {
    const viewer = viewerRef.current
    if (!viewer) return
    const carto = viewer.camera.positionCartographic
    viewer.camera.cancelFlight()
    viewer.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(
        Cesium.Math.toDegrees(carto.longitude),
        Cesium.Math.toDegrees(carto.latitude),
        carto.height,
      ),
      orientation: {
        heading: Cesium.Math.toRadians(nextHeading),
        pitch: Cesium.Math.toRadians(nextPitch),
        roll: 0,
      },
      duration: 0.5,
      easingFunction: Cesium.EasingFunction.QUADRATIC_IN_OUT,
    })
  }, [])

  return (
    <div className={`geo-viewer ${compact ? 'is-compact' : ''}`}>
      <div ref={containerRef} className="geo-cesium-container" />
      {status.state === 'loading' && (
        <div className="geo-overlay geo-loading">
          <LoaderCircle size={18} className="spin" /> {status.message}
        </div>
      )}
      {status.state !== 'loading' && (
        <div className={`geo-provider-badge status-${status.state}`}>
          <Layers3 size={13} /> {providerInfo.short}
          <span>{status.state === 'ready' ? 'LIVE' : status.state === 'warning' ? 'LIMITED' : 'ERROR'}</span>
        </div>
      )}
      {status.state === 'error' && (
        <div className="geo-error-banner">
          <AlertTriangle size={16} />
          <div>
            <strong>DATA PROVIDER UNAVAILABLE</strong>
            <p>{status.message}</p>
            <div className="geo-fallback-actions">
              <button type="button" onClick={() => switchProvider('google')} disabled={!GOOGLE_MAPS_API_KEY}>Google 3D {!GOOGLE_MAPS_API_KEY && '(key required)'}</button>
              <button type="button" onClick={() => switchProvider('cesium-osm')}>Cesium OSM</button>
              <button type="button" onClick={() => switchProvider('imagery')}>Imagery only</button>
            </div>
          </div>
        </div>
      )}
      {status.state === 'warning' && (
        <div className="geo-warning-banner">
          <AlertTriangle size={15} /> {status.message}
        </div>
      )}
      {!compact && (
        <div className="geo-toolbar">
          <select
            className="geo-mode-select"
            value={cameraMode || mode}
            onChange={(event) => {
              const id = event.target.value
              setMode(id)
              const target = CAMERA_MODES.find((item) => item.id === id)
              if (!target) return
              introCancelled.current = true
              introTimers.current.forEach(clearTimeout)
              introTimers.current = []
              setHeading(target.heading)
              setPitch(target.pitch)
              flyTo({ ...target, offset: false }, target.duration)
            }}
            aria-label="Camera mode"
          >
            <option value="">Camera mode</option>
            {CAMERA_MODES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
          <button type="button" onClick={() => { setMode(''); flyTo({ lon: CHANGSHA.lon, lat: CHANGSHA.lat, height: 18000000, pitch: -90, offset: false }, 2.4) }} title="Global view"><Globe2 size={14} /></button>
          <button type="button" onClick={() => { setMode('city'); flyTo(LANDMARK_FLIGHTS[0], 3) }} title="Return to city centre"><MapPin size={14} /></button>
          <button type="button" onClick={() => { setMode('city'); flyTo(CAMERA_MODES[2], 2.4) }} title="City aerial view"><Compass size={14} /></button>
          <button type="button" onClick={() => setDebugOpen((value) => !value)} className={debugOpen ? 'is-active' : ''} title="Data provider debug panel"><Maximize2 size={14} /></button>
        </div>
      )}
      {debugOpen && (
        <div className="geo-debug-panel">
          <strong>ACTIVE DATA PROVIDER</strong>
          <span>{providerInfo.name}</span>
          <span>Status: {status.state} · Tiles loaded: {status.tiles} · Failed tiles: {failedTiles}</span>
          <span>Camera height: {heightKm}</span>
          <span>Lat: {(status.lat || CHANGSHA.lat).toFixed(5)}° N · Lon: {(status.lon || CHANGSHA.lon).toFixed(5)}° E</span>
          <div className="geo-orientation">
            <label>Heading {heading}°<input type="range" min="0" max="359" value={heading} onChange={(event) => { const v = Number(event.target.value); setHeading(v); applyOrientation(v, pitch) }} /></label>
            <label>Tilt {pitch}°<input type="range" min="-89" max="0" value={pitch} onChange={(event) => { const v = Number(event.target.value); setPitch(v); applyOrientation(heading, v) }} /></label>
            <button type="button" onClick={() => { setHeading(25); setPitch(-45); applyOrientation(25, -45) }}><RotateCcw size={12} /> Reset orientation</button>
          </div>
          <div className="geo-provider-switch">
            <span>Provider (explicit)</span>
            <button type="button" className={activeProvider === 'google' ? 'is-active' : ''} onClick={() => switchProvider('google')} disabled={!GOOGLE_MAPS_API_KEY}>Google</button>
            <button type="button" className={activeProvider === 'cesium-osm' ? 'is-active' : ''} onClick={() => switchProvider('cesium-osm')}>OSM</button>
            <button type="button" className={activeProvider === 'imagery' ? 'is-active' : ''} onClick={() => switchProvider('imagery')}>Imagery</button>
          </div>
          <small><SlidersHorizontal size={11} /> {providerInfo.description}</small>
          <small>Google coverage report: {GOOGLE_MAPS_API_KEY ? 'run npm run tiles:probe for per-destination status' : 'not verified — no API key configured'}</small>
        </div>
      )}
      <div className="geo-attribution">{providerInfo.attribution}</div>
    </div>
  )
}
