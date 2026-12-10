import React from 'react';
import posthog from 'posthog-js';

// Single global error boundary: reports React render errors to PostHog Error Tracking.
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    posthog.captureException(error, {
      componentStack: errorInfo?.componentStack,
    });
  }

  render() {
    if (this.state.hasError) {
      return (
        <main>
          <h1>Something went wrong</h1>
          <p>Please try reloading the page.</p>
        </main>
      );
    }
    return this.props.children;
  }
}
