"use client";

import React from "react";

export default class CanvasErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.warn("WebGL/Three.js Canvas caught an error, applying fallback dark background:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="absolute inset-0 bg-gradient-to-b from-[#02050b] via-obsidian-950 to-obsidian-950 z-0">
          {/* Subtle glowing sunset gradient fallback */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-400/5 rounded-full blur-[100px] pointer-events-none" />
        </div>
      );
    }

    return this.props.children;
  }
}
