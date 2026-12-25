import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import LandmarkExplorer from './components/LandmarkExplorer.jsx'
import CityAtlas from './components/CityAtlas.jsx'
import DestinationPage from './components/DestinationPage.jsx'
import FoodExplorer from './components/FoodExplorer.jsx'
import CultureGallery from './components/CultureGallery.jsx'
import { HistoryTimeline, MawangduiMuseum } from './components/HistoryExperience.jsx'
import DayItinerary from './components/DayItinerary.jsx'
import ModernChangsha from './components/ModernChangsha.jsx'
import AIAssistant from './components/AIAssistant.jsx'
import ClassroomSection from './components/ClassroomSection.jsx'
import { Stats, CityMap } from './components/DataVisuals.jsx'
import { FutureVision } from './components/ComparisonFeatures.jsx'
import { Quiz, QRPanel } from './components/InteractionFeatures.jsx'
import PresentationMode from './components/PresentationMode.jsx'
import GeoShowcase from './components/GeoShowcase.jsx'
import ExperienceLab from './components/experiences/ExperienceLab.jsx'
import { AudienceVote } from './components/experiences/DirectorMode.jsx'
import Footer from './components/Footer.jsx'
import AppErrorBoundary from './components/ErrorBoundary.jsx'
import { LANDMARKS } from './data/changsha.js'
import './styles.css'

const EvolutionExperience = lazy(() => import('./components/EvolutionExperience.jsx'))

const THREE_D_IDS = new Set([
  'orange-isle', 'yuelu-mountain', 'yuelu-academy', 'hunan-museum',
  'taiping-street', 'wuyi-square', 'changsha-ifs',
])

function placeFromHash() {
  const match = window.location.hash.match(/^#place\/([a-z0-9-]+)/i)
  return match ? match[1] : null
}

export default function App() {
  const audienceMode = useMemo(() => new URLSearchParams(window.location.search).has('director'), [])
  const [presenting, setPresenting] = useState(false)
  const [showcaseOpen, setShowcaseOpen] = useState(false)
  const [phase, setPhase] = useState('world')
  const [autoRotate, setAutoRotate] = useState(true)
  const [selectedLandmark, setSelectedLandmark] = useState(LANDMARKS[0].id)
  const [placeId, setPlaceId] = useState(placeFromHash)
  const timers = useRef([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  useEffect(() => {
    const onHash = () => setPlaceId(placeFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const navigate = useCallback((id) => {
    if (placeId) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`)
      setPlaceId(null)
    }
    requestAnimationFrame(() => {
      const target = document.getElementById(id)
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      else window.scrollTo({ top: 0, behavior: 'smooth' })
    })
  }, [placeId])

  const openPlace = useCallback((id) => {
    if (!id) return
    window.location.hash = `#place/${id}`
    setPlaceId(id)
  }, [])

  const dismissPlace = useCallback(() => {
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`)
    setPlaceId(null)
  }, [])

  const scrollToSection = useCallback((id) => {
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }, [])

  const closePlace = useCallback(() => {
    dismissPlace()
    scrollToSection('atlas')
  }, [dismissPlace, scrollToSection])

  const explorePlace = useCallback((id) => {
    dismissPlace()
    if (THREE_D_IDS.has(id)) {
      setSelectedLandmark(id)
      scrollToSection('landmarks')
      return
    }
    scrollToSection('map')
  }, [dismissPlace, scrollToSection])

  const startJourney = useCallback(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    setPhase('china')
    timers.current.push(setTimeout(() => setPhase('changsha'), 2600))
  }, [])

  const exploreLandmarks = useCallback(() => {
    setPhase('changsha')
    navigate('landmarks')
  }, [navigate])

  const resetView = useCallback(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    setPhase('world')
  }, [])

  const enterPresentation = useCallback(() => {
    // Mount the overlay in this same tick so scene 1 appears immediately.
    // PresentationMode requests browser fullscreen after its first frame.
    setPresenting(true)
  }, [])

  const exitPresentation = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    setPresenting(false)
  }, [])

  const exitToExperiences = useCallback(() => {
    exitPresentation()
    timers.current.push(setTimeout(() => {
      const target = document.getElementById('experience-lab')
      if (!target) return
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY, behavior: 'instant' })
    }, 260))
  }, [exitPresentation])

  const directorFly = useCallback((id) => {
    dismissPlace()
    setSelectedLandmark(id)
    scrollToSection('landmarks')
    timers.current.push(setTimeout(() => {
      window.location.hash = `#place/${id}`
      setPlaceId(id)
    }, 5200))
  }, [dismissPlace, scrollToSection])

  const openShowcase = useCallback(() => {
    dismissPlace()
    setPresenting(false)
    setShowcaseOpen(true)
  }, [dismissPlace])

  const exitToShowcase = useCallback(() => {
    exitPresentation()
    setShowcaseOpen(true)
  }, [exitPresentation])

  if (audienceMode) return <AudienceVote />

  if (presenting) {
    return (
      <AppErrorBoundary>
        <PresentationMode
          onClose={exitPresentation}
          onSelectLandmark={setSelectedLandmark}
          onOpenExperiences={exitToExperiences}
          onOpenShowcase={exitToShowcase}
        />
      </AppErrorBoundary>
    )
  }

  return (
    <div className="app-shell">
      <Navbar onNavigate={navigate} onPresent={enterPresentation} onOpenShowcase={openShowcase} />
      <Hero
        phase={phase}
        autoRotate={autoRotate}
        onToggleRotate={() => setAutoRotate((value) => !value)}
        onStart={startJourney}
        onExplore={exploreLandmarks}
        onReset={resetView}
        onOpenAtlas={() => navigate('atlas')}
      />
      <Stats />
      <LandmarkExplorer selectedId={selectedLandmark} onSelect={setSelectedLandmark} onNavigate={navigate} onOpenShowcase={openShowcase} />
      <CityAtlas onOpen={openPlace} />
      <FoodExplorer />
      <CultureGallery />
      <HistoryTimeline />
      <MawangduiMuseum />
      <DayItinerary onOpenPlace={openPlace} />
      <ModernChangsha />
      <CityMap onOpenPlace={openPlace} />
      <Suspense fallback={<div className="section-loading">Loading era comparison…</div>}>
        <EvolutionExperience />
      </Suspense>
      <FutureVision />
      <AIAssistant />
      <ClassroomSection onOpenPlace={openPlace} />
      <ExperienceLab onFlyTo={directorFly} />
      <Quiz />
      <QRPanel />
      <Footer onPresent={enterPresentation} />
      {showcaseOpen && (
        <AppErrorBoundary>
          <GeoShowcase onClose={() => setShowcaseOpen(false)} onOpenPlace={(id) => { setShowcaseOpen(false); openPlace(id) }} />
        </AppErrorBoundary>
      )}
      {placeId && (
        <AppErrorBoundary>
          <DestinationPage id={placeId} onClose={closePlace} onOpen={openPlace} onExplore={explorePlace} />
        </AppErrorBoundary>
      )}
    </div>
  )
}
