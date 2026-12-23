import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
  /** What to show instead. Call `retry` to render the children again. */
  fallback: (retry: () => void) => ReactNode
  /** The error clears when this value changes, for example when the visitor opens another page. */
  resetKey?: string
}

interface ErrorBoundaryState {
  failed: boolean
  resetKey: string | undefined
}

/** Catches errors thrown while rendering, so one broken part can't blank the whole site. */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { failed: false, resetKey: this.props.resetKey }

  static getDerivedStateFromError(): Partial<ErrorBoundaryState> {
    return { failed: true }
  }

  static getDerivedStateFromProps(
    props: ErrorBoundaryProps,
    state: ErrorBoundaryState,
  ): Partial<ErrorBoundaryState> | null {
    return props.resetKey === state.resetKey ? null : { failed: false, resetKey: props.resetKey }
  }

  componentDidCatch(error: unknown, info: ErrorInfo) {
    // Send the error to a reporting service from here if you add one.
    console.error('Part of the page failed to render.', error, info.componentStack)
  }

  retry = () => this.setState({ failed: false })

  render() {
    return this.state.failed ? this.props.fallback(this.retry) : this.props.children
  }
}
