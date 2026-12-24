import React from 'react';

export class WebGLErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.warn('[WebGL Fallback]', error?.message || error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-obsidian via-void to-surface/60">
          <div className="h-48 w-48 rounded-full bg-accent/15 blur-3xl animate-pulse-slow" />
        </div>
      );
    }
    return this.props.children;
  }
}
