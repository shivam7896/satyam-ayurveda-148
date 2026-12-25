import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { Rotate3d, Lock } from 'lucide-react';
import { MEDIA, SPINE_STAGES } from '../data/siteContent';
import { SpineScene3D, SpineScrollState } from './SpineScene3D';

gsap.registerPlugin(ScrollTrigger);

/** Simple ErrorBoundary + WebGL availability check for graceful static fallback */
class WebGLErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export const SpineExperience: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const scrollStateRef = useRef<SpineScrollState>({
    progress: 0,
    stageIndex: 0,
    freeOrbit: false,
  });

  const [activeStage, setActiveStage] = useState(0);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [freeOrbit, setFreeOrbit] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const stRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    setWebglSupported(isWebGLAvailable());
  }, []);

  useEffect(() => {
    scrollStateRef.current.freeOrbit = freeOrbit;
  }, [freeOrbit]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      stRef.current = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=420%',
        pin: true,
        scrub: 0.75,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          scrollStateRef.current.progress = p;
          const idx = Math.min(
            SPINE_STAGES.length - 1,
            Math.floor(p * SPINE_STAGES.length)
          );
          if (idx !== scrollStateRef.current.stageIndex) {
            scrollStateRef.current.stageIndex = idx;
            setActiveStage(idx);
          }
          setScrollPercent(Math.round(p * 100));
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const jumpToStage = (index: number) => {
    setFreeOrbit(false);
    const st = stRef.current;
    if (!st) return;
    const fraction = index / (SPINE_STAGES.length - 1);
    const targetScroll = st.start + (st.end - st.start) * fraction;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  const current = SPINE_STAGES[activeStage];

  const renderHeading = (heading: string, italicWord?: string) => {
    if (!italicWord) return heading;
    const parts = heading.split(italicWord);
    if (parts.length < 2) return heading;
    return (
      <>
        {parts[0]}
        <em className="italic font-light text-[#E3CEAE]">{italicWord}</em>
        {parts.slice(1).join(italicWord)}
      </>
    );
  };

  const staticFallback = (
    <div className="w-full h-full flex items-center justify-center bg-[#10241C] p-12">
      <div className="text-center max-w-md space-y-5">
        <img
          src={MEDIA.sciaticaPlate}
          alt="Static anatomical illustration of the lumbar spine and sciatic nerve"
          className="w-60 mx-auto opacity-85"
        />
        <p className="text-xs tracking-[0.14em] uppercase text-[#A9B7A0]">
          Interactive 3D unavailable on this device · Showing anatomical plate
        </p>
      </div>
    </div>
  );

  return (
    <section
      id="sciatica"
      ref={sectionRef}
      className="relative w-full h-screen bg-[#10241C] text-[#FAF9F5] overflow-hidden"
    >
      {/* Full-Bleed Interactive 3D Canvas positioned gently to the right on desktop */}
      <div className="absolute inset-0 z-0">
        {webglSupported ? (
          <WebGLErrorBoundary fallback={staticFallback}>
            <SpineScene3D
              scrollStateRef={scrollStateRef}
              freeOrbit={freeOrbit}
            />
          </WebGLErrorBoundary>
        ) : (
          staticFallback
        )}
      </div>

      {/* Subtle directional gradient so left-column editorial copy stays razor-legible */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'linear-gradient(90deg, rgba(14, 31, 24, 0.88) 0%, rgba(14, 31, 24, 0.56) 34%, rgba(14, 31, 24, 0.08) 62%, rgba(14, 31, 24, 0.25) 100%)',
        }}
      />

      {/* Editorial Scrollytelling Overlay */}
      <div className="relative z-20 h-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 py-24 md:py-28 flex flex-col justify-between pointer-events-none">
        {/* Top Meta Bar */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="eyebrow text-[10px] text-[#A9B7A0]">
              Interactive Anatomical Study
            </span>
            <span className="hidden sm:block w-8 h-[1px] bg-[#FAF9F5]/25" />
            <span className="hidden sm:inline font-serif-editorial italic text-sm text-[#D8CCB8]">
              L1–S1 &amp; Sciatic Pathway
            </span>
          </div>

          <button
            type="button"
            onClick={() => setFreeOrbit((v) => !v)}
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[#FAF9F5]/24 bg-[#10241C]/65 backdrop-blur-sm px-4 py-2 text-[10px] tracking-[0.16em] uppercase text-[#FAF9F5]/85 hover:border-[#D8CCB8] hover:text-[#D8CCB8] transition-colors cursor-pointer"
          >
            {freeOrbit ? (
              <>
                <Lock className="w-3 h-3" strokeWidth={1.5} />
                Return to Scroll View
              </>
            ) : (
              <>
                <Rotate3d className="w-3.5 h-3.5" strokeWidth={1.5} />
                Inspect in 3D
              </>
            )}
          </button>
        </div>

        {/* Left Explanatory Text Stage */}
        <div className="max-w-md md:max-w-[460px] my-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto"
            >
              <p className="eyebrow text-[10px] text-[#D8CCB8] mb-4">
                {current.eyebrow}
              </p>

              <h2 className="font-serif-editorial text-[clamp(2.1rem,3.8vw,3.45rem)] font-light leading-[1.08] tracking-[-0.015em] text-[#FAF9F5]">
                {renderHeading(current.heading, current.italicWord)}
              </h2>

              <p className="mt-6 text-[14px] md:text-[15px] leading-[1.78] font-light text-[#FAF9F5]/84">
                {current.body}
              </p>

              <p className="mt-4 text-[12px] leading-[1.68] font-light text-[#A9B7A0] border-l border-[#D8CCB8]/35 pl-4">
                {current.detail}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Stage Navigation & Progress Rail */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="flex items-center gap-3 md:gap-5 pointer-events-auto flex-wrap">
            {SPINE_STAGES.map((stage, i) => {
              const isActive = i === activeStage;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => jumpToStage(i)}
                  className="group flex flex-col items-start gap-2 cursor-pointer"
                  aria-label={`Jump to stage ${stage.stageNumber}: ${stage.heading}`}
                >
                  <span
                    className={`font-serif-editorial text-sm transition-colors duration-300 ${
                      isActive
                        ? 'text-[#FAF9F5]'
                        : 'text-[#FAF9F5]/42 group-hover:text-[#D8CCB8]'
                    }`}
                  >
                    {stage.stageNumber}
                  </span>
                  <span
                    className={`block h-[1px] transition-all duration-500 ${
                      isActive
                        ? 'w-10 bg-[#D97E3B]'
                        : 'w-5 bg-[#FAF9F5]/22 group-hover:bg-[#FAF9F5]/50'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 text-[10px] tracking-[0.18em] uppercase text-[#FAF9F5]/55">
            <span>{freeOrbit ? 'Drag to rotate · Pinch/scroll to zoom' : 'Scroll to advance'}</span>
            <span className="font-serif-editorial text-sm text-[#D8CCB8]">
              {scrollPercent.toString().padStart(2, '0')}%
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
