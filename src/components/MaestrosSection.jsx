import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MAESTROS } from '../data/meraquiData';

export default function MaestrosSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = MAESTROS[activeIndex];

  return (
    <section
      id="maestros"
      className="relative z-10 bg-[#f3efe6]/50 border-t border-[#57534a]/15 py-24 sm:py-32 px-6 sm:px-14 lg:px-20"
    >
      <div className="mx-auto max-w-[1320px]">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center mb-16 sm:mb-20">
          <p className="mrq-eyebrow mb-4">02 — THE MAESTROS</p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-light text-[#3f3b33] leading-[1.08] mb-5">
            The hands behind the masterpiece
          </h2>
          <p className="text-sm sm:text-base text-[#57534a] leading-relaxed">
            Six practices were brought to one table before a single line was
            drawn. Each of them arrived with a drawing of their own.
          </p>
        </div>

        {/* Split Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Portrait Preview */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[400px] aspect-[4/5] overflow-hidden border border-[#57534a]/20 bg-[#eae4d7]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active.id}
                  src={active.image}
                  alt={active.name}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full object-cover object-top grayscale contrast-105 sepia-[0.14]"
                />
              </AnimatePresence>

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141311]/85 via-[#141311]/40 to-transparent p-6 text-[#fefefe]">
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#dcb87c] mb-1">
                  {active.discipline}
                </p>
                <p className="font-serif text-2xl font-light">{active.name}</p>
                <p className="text-xs text-[#f3efe6]/80">{active.firm}</p>
              </div>
            </div>

            <p className="mt-5 max-w-[400px] text-center font-serif italic text-base text-[#57534a] leading-relaxed">
              "{active.quote}"
            </p>
          </div>

          {/* Right: Numbered Rows 01–06 */}
          <div className="lg:col-span-7 border-t border-[#57534a]/20">
            {MAESTROS.map((m, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={m.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`group w-full text-left border-b border-[#57534a]/20 py-5 sm:py-6 px-3 sm:px-4 transition-colors duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                    isActive ? 'bg-[#fefefe]/80' : 'hover:bg-[#fefefe]/45'
                  }`}
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className={`font-serif text-lg transition-colors ${
                        isActive ? 'text-[#c69b57]' : 'text-[#918b7d]'
                      }`}
                    >
                      {m.id}
                    </span>
                    <div>
                      <span
                        className={`font-serif text-2xl sm:text-[1.75rem] font-light transition-colors ${
                          isActive
                            ? 'text-[#3f3b33]'
                            : 'text-[#57534a] group-hover:text-[#3f3b33]'
                        }`}
                      >
                        {m.name}
                      </span>
                      <span className="ml-3 text-xs sm:text-sm text-[#6c665b]">
                        {m.firm}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] uppercase tracking-[0.24em] transition-colors ${
                      isActive ? 'text-[#885e24]' : 'text-[#918b7d]'
                    }`}
                  >
                    {m.discipline}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
