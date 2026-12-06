import { Component, type ErrorInfo, type ReactNode } from 'react'
import { HeroFallback } from './HeroFallback'

interface Props {
  children: ReactNode
}

interface State {
  failed: boolean
}

export class WebGLBoundary extends Component<Props, State> {
  state: State = { failed: false }

  static getDerivedStateFromError(): State {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('3D hero unavailable', error.message, info.componentStack)
  }

  render() {
    if (this.state.failed) return <HeroFallback />
    return this.props.children
  }
}
