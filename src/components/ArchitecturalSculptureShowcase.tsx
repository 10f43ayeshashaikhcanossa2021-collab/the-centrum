import React, { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion, useScroll, useMotionValueEvent } from 'motion/react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { IMAGES } from '../data/hotelData';
import type { SculptureViewPreset } from './CentrumSculpture3D';

const CentrumSculpture3D = React.lazy(() => import('./CentrumSculpture3D'));

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function isWebGLSupported(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

const StaticArchitecturalFallback: React.FC = () => (
  <div className="relative w-full h-full flex items-center justify-center bg-[#1F1108] overflow-hidden">
    <img
      src={IMAGES.exteriorView}
      alt="The Centrum architectural courtyard exterior"
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      className="absolute inset-0 w-full h-full object-cover opacity-35"
    />
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-gradient-to-t from-[#1F1108] via-[#1F1108]/60 to-[#1F1108]/40"
    />
    <div className="relative z-10 text-center px-6 max-w-sm">
      <svg
        viewBox="0 0 120 120"
        className="w-24 h-24 mx-auto mb-4 text-[#D5B596]"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="1.2" strokeDasharray="190 40" />
        <circle cx="60" cy="60" r="34" stroke="currentColor" strokeWidth="1.2" strokeDasharray="140 35" />
        <circle cx="60" cy="60" r="22" stroke="currentColor" strokeWidth="1.2" strokeDasharray="90 25" />
        <circle cx="60" cy="60" r="8" fill="currentColor" fillOpacity="0.8" />
      </svg>
      <p className="font-serif text-xl text-[#FAF6F1]">The Fingerprint Emblem</p>
      <p className="mt-1 text-xs text-[#FAF6F1]/75 leading-relaxed">
        Sculptural Identity Concept — Inspired by The Centrum’s Fingerprint emblem and sandstone
        courtyards.
      </p>
    </div>
  </div>
);

export const ArchitecturalSculptureShowcase: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [preset, setPreset] = useState<SculptureViewPreset>('courtyard');
  const [scrollProgress, setScrollProgress] = useState(0.5);
  const [webglReady, setWebglReady] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setScrollProgress(latest);
  });

  useEffect(() => {
    setWebglReady(isWebGLSupported());
  }, []);

  const showInteractive3D = webglReady && !contextLost && !shouldReduceMotion;

  return (
    <section
      ref={containerRef}
      aria-label="Architectural Identity Interactive Concept"
      className="py-20 sm:py-28 bg-[#1F1108] text-[#FAF6F1] border-y border-white/10"
    >
      <div className="max-w-[1380px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Narrative Column */}
        <div className="lg:col-span-5 space-y-6">
          <p className="text-xs tracking-[0.24em] uppercase text-[#D5B596]">
            Architectural Philosophy · Interactive Concept
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl leading-[1.1] text-[#FAF6F1]">
            The Fingerprint & Courtyard Reflection
          </h2>
          <p className="text-sm sm:text-base text-[#FAF6F1]/80 leading-relaxed">
            Chosen as The Centrum’s defining emblem, the Fingerprint honours individuality across
            every wing of our six-acre Sushant Golf City estate—expressed through curved sandstone
            colonnades, timber louvers, and still courtyard waters.
          </p>

          <div className="pt-2 space-y-4 border-t border-white/15">
            <div className="grid grid-cols-2 gap-6 text-xs">
              <div>
                <div className="text-[#D5B596] uppercase tracking-[0.18em]">Emblem Form</div>
                <p className="mt-1 text-[#FAF6F1]/75 leading-relaxed">
                  Concentric brushed bronze arcs orbiting a warm sandstone core.
                </p>
              </div>
              <div>
                <div className="text-[#D5B596] uppercase tracking-[0.18em]">Spatial Rhythm</div>
                <p className="mt-1 text-[#FAF6F1]/75 leading-relaxed">
                  Horizontal colonnades framing open skies rather than enclosed towers.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Link
              to="/about-us"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#FAF6F1] text-[#341F12] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#F1EAE1] transition-colors"
            >
              Explore Design Heritage <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#D5B596] hover:text-white transition-colors"
            >
              View Property Photographs <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Right Interactive 3D Viewport */}
        <div className="lg:col-span-7">
          <div className="relative h-[380px] sm:h-[460px] lg:h-[520px] w-full bg-[#150C06] border border-white/15 overflow-hidden">
            {/* Subtle top architectural caption strip (never obstructs center) */}
            <div className="pointer-events-none absolute top-4 left-5 right-5 z-10 flex items-center justify-between gap-4 text-[11px] tracking-[0.16em] uppercase text-[#FAF6F1]/70">
              <span>Sculptural Identity Concept · Drag to Orbit</span>
              <span className="hidden sm:inline text-[#D5B596]">Interactive 3D</span>
            </div>

            {showInteractive3D ? (
              <CanvasErrorBoundary fallback={<StaticArchitecturalFallback />}>
                <Suspense fallback={<StaticArchitecturalFallback />}>
                  <CentrumSculpture3D
                    preset={preset}
                    scrollProgress={scrollProgress}
                    reducedMotion={shouldReduceMotion}
                    onContextLost={() => setContextLost(true)}
                  />
                </Suspense>
              </CanvasErrorBoundary>
            ) : (
              <StaticArchitecturalFallback />
            )}

            {/* Minimal bottom camera preset dock without backdrop-blur over WebGL canvas */}
            {showInteractive3D && (
              <div className="absolute bottom-4 inset-x-4 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                <div className="flex flex-wrap items-center gap-1.5 pointer-events-auto">
                  {(
                    [
                      { id: 'courtyard', label: 'Courtyard View' },
                      { id: 'emblem', label: 'Fingerprint Orbit' },
                      { id: 'colonnade', label: 'Colonnade Detail' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPreset(item.id)}
                      className={`px-3 py-1.5 text-[11px] uppercase tracking-[0.15em] transition-colors border ${
                        preset === item.id
                          ? 'bg-[#D5B596] text-[#1F1108] border-[#D5B596] font-medium'
                          : 'bg-[#1F1108]/90 text-[#FAF6F1]/85 border-white/20 hover:border-[#D5B596]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setPreset('courtyard')}
                  aria-label="Reset 3D camera view"
                  className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] uppercase tracking-[0.15em] bg-[#1F1108]/90 text-[#FAF6F1]/80 border border-white/20 hover:text-white hover:border-[#D5B596] transition-colors"
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
              </div>
            )}
          </div>
          <p className="mt-2.5 text-[11px] text-[#FAF6F1]/60 leading-relaxed">
            Sculptural Identity Concept inspired by The Centrum’s Fingerprint emblem and sandstone
            courtyards; architectural photographs appear throughout the gallery.
          </p>
        </div>
      </div>
    </section>
  );
};
