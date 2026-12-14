import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, X } from 'lucide-react';
import { ALL_AMENITIES, AMENITY_STEPS } from '../data/meraquiData';

const AERIAL_KEYFRAMES = [
  { scale: 1.0, x: 0, y: 0 },
  { scale: 1.65, x: 16, y: 10 },
  { scale: 1.75, x: -12, y: 14 },
  { scale: 1.7, x: 14, y: -12 },
  { scale: 1.8, x: -16, y: -10 },
  { scale: 1.35, x: 4, y: -4 },
  { scale: 1.04, x: 0, y: 0 },
];

export default function AmenitiesSection() {
  const wrapperRef = useRef(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [aerialTransform, setAerialTransform] = useState('scale(1) translate3d(0%, 0%, 0)');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    let targetRatio = 0;
    let currentRatio = 0;
    let rafId = 0;

    const readScroll = () => {
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      targetRatio = Math.min(0.999, Math.max(0, -rect.top / scrollable));
    };

    const tick = () => {
      readScroll();
      currentRatio += (targetRatio - currentRatio) * 0.1;
      const n = AMENITY_STEPS.length;
      const scaled = currentRatio * (n - 1);
      const i0 = Math.floor(scaled);
      const i1 = Math.min(n - 1, i0 + 1);
      const frac = scaled - i0;

      const k0 = AERIAL_KEYFRAMES[i0];
      const k1 = AERIAL_KEYFRAMES[i1];
      const s = k0.scale + (k1.scale - k0.scale) * frac;
      const x = k0.x + (k1.x - k0.x) * frac;
      const y = k0.y + (k1.y - k0.y) * frac;

      setAerialTransform(`scale(${s.toFixed(3)}) translate3d(${x.toFixed(2)}%, ${y.toFixed(2)}%, 0)`);
      setStepIdx(Math.min(n - 1, Math.floor(currentRatio * n)));
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const currentStep = AMENITY_STEPS[stepIdx] || AMENITY_STEPS[0];

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(ALL_AMENITIES.map((a) => a.category)))],
    []
  );

  const filteredAmenities = useMemo(() => {
    return ALL_AMENITIES.filter((item) => {
      const matchesCat = category === 'All' || item.category === category;
      const matchesQ =
        !query.trim() ||
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.no.includes(query);
      return matchesCat && matchesQ;
    });
  }, [category, query]);

  return (
    <section id="amenities" className="relative z-10 bg-[#141311] text-[#fefefe]">
      {/* Pinned Scroll-Zooming Aerial Showcase */}
      <div
        ref={wrapperRef}
        className="relative"
        style={{ height: `${AMENITY_STEPS.length * 54}vh` }}
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#141311]">
          {/* Aerial Image with Continuous Interpolated Pan/Zoom */}
          <img
            src="/images/optimized/sports-aerial-1440.webp"
            alt="Meraqui Sports Arena Aerial"
            className="h-full w-full object-cover object-center will-change-transform opacity-80"
            style={{ transform: aerialTransform }}
          />

          {/* Dark Architectural Gradient Overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(20,19,17,0.9) 0%, rgba(20,19,17,0.45) 48%, rgba(20,19,17,0.22) 100%)',
            }}
          />

          {/* Left Narrative Card */}
          <div className="absolute inset-0 flex items-center px-6 sm:px-14 lg:px-20">
            <div className="max-w-md">
              <AnimatePresence mode="wait">
                <motion.div
                  key={stepIdx}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="mrq-eyebrow-light mb-3">{currentStep.eyebrow}</p>
                  <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.3rem] font-light leading-[1.06] text-[#fefefe] mb-4">
                    {currentStep.title}
                  </h2>
                  <div className="w-16 h-px bg-[#c69b57] mb-5" />
                  <p className="text-sm sm:text-base text-[#f3efe6]/85 leading-relaxed mb-8">
                    {currentStep.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Step Dots */}
              <div className="flex items-center gap-2 mb-8">
                {AMENITY_STEPS.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-[2px] transition-all duration-300 ${
                      idx === stepIdx
                        ? 'w-8 bg-[#c69b57]'
                        : 'w-3 bg-[#fefefe]/25'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={() => setDrawerOpen(true)}
                className="inline-flex items-center gap-3 border border-[#c69b57] bg-[#141311]/70 px-6 py-3.5 text-[11px] uppercase tracking-[0.24em] text-[#fefefe] backdrop-blur-sm transition-colors hover:bg-[#c69b57] hover:text-[#141311]"
              >
                <Plus size={14} />
                <span>Explore All 51 Amenities</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 51 Named Amenities Drawer / Modal */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex justify-end bg-[#141311]/80 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-full w-full max-w-2xl bg-[#f3efe6] text-[#3f3b33] flex flex-col shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="border-b border-[#57534a]/20 p-6 sm:p-8 flex items-start justify-between">
                <div>
                  <p className="mrq-eyebrow mb-1">04 — THE AMENITIES</p>
                  <h3 className="font-serif text-3xl sm:text-4xl font-light text-[#3f3b33]">
                    51 Named Amenities
                  </h3>
                </div>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="p-2 text-[#57534a] hover:text-[#141311]"
                  aria-label="Close amenities list"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Search & Filter */}
              <div className="border-b border-[#57534a]/15 px-6 sm:px-8 py-4 space-y-3 bg-[#fefefe]/60">
                <div className="relative">
                  <Search
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#918b7d]"
                  />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search amenities (e.g. Padel, Yoga, Pool)..."
                    className="w-full border border-[#57534a]/20 bg-[#fefefe] pl-9 pr-4 py-2 text-sm text-[#3f3b33] placeholder-[#918b7d] focus:border-[#c69b57] focus:outline-none"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className={`px-3 py-1 text-[10px] uppercase tracking-[0.18em] border transition-colors ${
                        category === cat
                          ? 'border-[#c69b57] bg-[#c69b57] text-[#fefefe]'
                          : 'border-[#57534a]/20 bg-transparent text-[#57534a] hover:border-[#c69b57]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scrollable List */}
              <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-4">
                <div className="divide-y divide-[#57534a]/15">
                  {filteredAmenities.map((item) => (
                    <div
                      key={item.no}
                      className="py-3.5 flex items-baseline justify-between gap-4"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-serif text-base text-[#885e24] w-6">
                          {item.no}
                        </span>
                        <span className="text-sm sm:text-base text-[#3f3b33]">
                          {item.name}
                        </span>
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#918b7d] shrink-0">
                        {item.category}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
