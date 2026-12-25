import { Component } from 'react'

export default class AppErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    // Keep the console useful for debugging without breaking the experience.
    console.warn('Visual component failed, showing fallback.', error)
  }

  render() {
    if (this.state.failed) {
      return this.props.fallback || <div className="scene-fallback">This visual is unavailable. All information remains accessible below.</div>
    }
    return this.props.children
  }
}
