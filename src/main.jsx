import { createRoot } from 'react-dom/client'
import './index.css'
import 'cesium/Build/Cesium/Widgets/widgets.css'
import App from './App.jsx'
import { BASE_URL, assetUrl } from './utils/assetUrl.js'

// Cesium loads its Workers, Assets, ThirdParty and Widgets folders from
// window.CESIUM_BASE_URL. This must run before the Cesium module is evaluated
// (it is imported lazily by the geo viewer), and it must include the deployment
// subpath so GitHub Pages can find dist/cesium/*.
window.CESIUM_BASE_URL = `${BASE_URL}cesium/`

// Expose the base to CSS: the static globe fallback paints the earth texture as
// a background image, and url() in CSS is not rewritten by Vite at runtime.
document.documentElement.style.setProperty(
  '--earth-texture',
  `url("${assetUrl('/assets/textures/earth_atmos_2048.jpg')}")`,
)

// React Three Fiber owns its own renderer root; StrictMode's simulated
// unmount/remount conflicts with Drei Html portals, so it is not used here.
createRoot(document.getElementById('root')).render(<App />)
