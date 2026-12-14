import React, { useEffect, useRef, useState } from 'react';
import { ARCHITECTURE_VIEWS } from '../data/meraquiData';

export default function ArchitectureSection() {
  const trackWrapperRef = useRef(null);
  const [scrollRatio, setScrollRatio] = useState(0);

  useEffect(() => {
    let targetRatio = 0;
    let currentRatio = 0;
    let rafId = 0;

    const readScroll = () => {
      const el = trackWrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      targetRatio = Math.min(1, Math.max(0, -rect.top / scrollable));
    };

    const tick = () => {
      readScroll();
      currentRatio += (targetRatio - currentRatio) * 0.11;
      if (Math.abs(targetRatio - currentRatio) < 0.0003) {
        currentRatio = targetRatio;
      }
      setScrollRatio(currentRatio);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const totalSlides = ARCHITECTURE_VIEWS.length;
  const activeIdx = Math.min(
    totalSlides - 1,
    Math.floor(scrollRatio * totalSlides)
  );
  const translatePct = scrollRatio * ((totalSlides - 1) / totalSlides) * 100;

  return (
    <section id="architecture" className="relative z-10">
      {/* Intro Banner */}
      <div className="bg-[#fefefe] border-t border-[#57534a]/15 py-20 sm:py-24 px-6 sm:px-14 lg:px-20">
        <div className="mx-auto max-w-[1320px]">
          <p className="mrq-eyebrow mb-4">03 — THE ARCHITECTURE</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#c69b57]/50">
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-light text-[#3f3b33] leading-[1.06]">
              Drawn with soul.{' '}
              <span className="italic text-[#885e24]">Built the same way.</span>
            </h2>
            <p className="text-xs uppercase tracking-[0.24em] text-[#6c665b]">
              Scroll to traverse seven views
            </p>
          </div>
        </div>
      </div>

      {/* Pinned Horizontal-Scroll Gallery */}
      <div
        ref={trackWrapperRef}
        className="relative bg-[#141311]"
        style={{ height: `${totalSlides * 54}vh` }}
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#141311]">
          {/* Horizontal Track */}
          <div
            className="flex h-full will-change-transform"
            style={{
              width: `${totalSlides * 100}%`,
              transform: `translate3d(-${translatePct}%, 0, 0)`,
            }}
          >
            {ARCHITECTURE_VIEWS.map((view, idx) => (
              <div
                key={view.tag}
                className="relative h-full w-full flex-shrink-0 overflow-hidden"
                style={{ width: `${100 / totalSlides}%` }}
              >
                <img
                  src={view.image}
                  alt={view.title}
                  className="h-full w-full object-cover object-center opacity-85 transition-transform duration-1000 ease-out"
                  style={{
                    transform: idx === activeIdx ? 'scale(1.03)' : 'scale(1.0)',
                  }}
                />
                {/* Dark vignette for legibility */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(20,19,17,0.58) 0%, rgba(20,19,17,0.12) 45%, rgba(20,19,17,0.82) 100%)',
                  }}
                />

                {/* Slide Title Overlay (Bottom Right) */}
                <div className="absolute bottom-14 right-6 sm:right-14 lg:right-20 max-w-md text-right text-[#fefefe]">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[#dcb87c] mb-2">
                    {view.tag}
                  </p>
                  <h3 className="font-serif text-3xl sm:text-5xl font-light leading-tight mb-2">
                    {view.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#f3efe6]/80 leading-relaxed">
                    {view.caption}
                  </p>
                </div>

                {/* Slide Counter */}
                <div className="absolute top-28 right-6 sm:right-14 lg:right-20 text-[11px] uppercase tracking-[0.26em] text-[#f3efe6]/65">
                  0{idx + 1} / 0{totalSlides}
                </div>
              </div>
            ))}
          </div>

          {/* Sticky Top-Left Label */}
          <div className="pointer-events-none absolute top-28 left-6 sm:left-14 lg:left-20 z-20">
            <p className="mrq-eyebrow-light mb-1">03 — THE ARCHITECTURE</p>
            <p className="font-serif text-xl sm:text-2xl text-[#fefefe]/90 font-light">
              Seven views of what gets built
            </p>
          </div>

          {/* Sticky Bottom-Left Artist's Impression + Progress Bar */}
          <div className="pointer-events-none absolute bottom-14 left-6 sm:left-14 lg:left-20 z-20 w-60 sm:w-80">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#f3efe6]/75 mb-2.5">
              <span>Artist&apos;s Impression</span>
              <span>{ARCHITECTURE_VIEWS[activeIdx]?.tag}</span>
            </div>
            <div className="h-[2px] w-full bg-[#fefefe]/20 overflow-hidden mb-3">
              <div
                className="h-full bg-[#c69b57]"
                style={{ width: `${Math.max(8, scrollRatio * 100)}%` }}
              />
            </div>
            <div className="flex items-center gap-1.5">
              {ARCHITECTURE_VIEWS.map((v, i) => (
                <span
                  key={v.tag}
                  className={`h-1 flex-1 transition-colors duration-300 ${
                    i <= activeIdx ? 'bg-[#dcb87c]' : 'bg-[#fefefe]/20'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
