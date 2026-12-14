import React from 'react';
import { motion } from 'framer-motion';

export default function EthosSection() {
  return (
    <section
      id="ethos"
      className="relative z-10 bg-[#fefefe] border-t border-[#57534a]/15 py-24 sm:py-32 px-6 sm:px-14 lg:px-20"
    >
      <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <p className="mrq-eyebrow mb-4">01 — THE ETHOS</p>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] font-light text-[#3f3b33] leading-[1.08] mb-7">
            A masterpiece inspired by the{' '}
            <span className="text-[#c69b57] italic">Greek art of living</span>
          </h2>

          <p className="font-serif text-xl sm:text-2xl italic font-light text-[#57534a] leading-relaxed mb-10 border-l-2 border-[#c69b57] pl-5">
            Meraki (μεράκι) — to do a thing with soul, creativity and love; to
            leave something of yourself in the work.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-[#57534a]/15 pt-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#885e24] mb-2.5">
                The Discipline
              </p>
              <p className="text-sm text-[#57534a] leading-relaxed">
                Every elevation is governed by classical proportion — axial
                symmetry, generous ceiling heights, and shaded colonnades that
                temper the Punjab sun naturally.
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#885e24] mb-2.5">
                The Result
              </p>
              <p className="text-sm text-[#57534a] leading-relaxed">
                Residences that age with dignity rather than trend; where stone,
                water and daylight compose a quiet sanctuary above Sector 126.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Classical Parthenon & Golden Ratio Blueprint Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <div className="relative border border-[#c69b57]/35 bg-[#f3efe6]/55 p-6 sm:p-10">
            <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.26em] text-[#885e24] mb-4">
              <span>Plate I · Classical Proportion</span>
              <span>φ = 1.618</span>
            </div>

            <svg
              viewBox="0 0 640 460"
              className="w-full h-auto text-[#57534a]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Greek key meander top & bottom border */}
              <rect
                x="16"
                y="16"
                width="608"
                height="428"
                stroke="#c69b57"
                strokeWidth="0.75"
                strokeOpacity="0.45"
              />
              <rect
                x="26"
                y="26"
                width="588"
                height="408"
                stroke="#57534a"
                strokeWidth="0.5"
                strokeOpacity="0.25"
                strokeDasharray="3 4"
              />

              {/* Golden Ratio Construction Grid */}
              <line x1="396" y1="26" x2="396" y2="434" stroke="#c69b57" strokeWidth="0.6" strokeOpacity="0.45" />
              <line x1="396" y1="278" x2="614" y2="278" stroke="#c69b57" strokeWidth="0.6" strokeOpacity="0.45" />
              <line x1="480" y1="278" x2="480" y2="434" stroke="#c69b57" strokeWidth="0.6" strokeOpacity="0.35" />

              {/* Golden Spiral Arc */}
              <path
                d="M 26 434 A 370 370 0 0 1 396 64 A 218 218 0 0 1 614 282 A 152 152 0 0 1 462 434 A 84 84 0 0 1 396 350"
                stroke="#c69b57"
                strokeWidth="1.15"
                strokeOpacity="0.7"
              />

              {/* Parthenon Pediment */}
              <polygon
                points="90,152 320,86 550,152"
                stroke="#3f3b33"
                strokeWidth="1.2"
              />
              <polygon
                points="116,146 320,96 524,146"
                stroke="#c69b57"
                strokeWidth="0.8"
              />
              {/* Entablature & Architrave */}
              <rect x="96" y="152" width="448" height="18" stroke="#3f3b33" strokeWidth="1" />
              <rect x="104" y="170" width="432" height="12" stroke="#57534a" strokeWidth="0.8" />

              {/* 8 Fluted Doric Columns */}
              {[124, 178, 232, 286, 354, 408, 462, 516].map((cx) => (
                <g key={cx}>
                  <rect
                    x={cx - 12}
                    y="182"
                    width="24"
                    height="8"
                    stroke="#3f3b33"
                    strokeWidth="0.9"
                  />
                  <line x1={cx - 9} y1="190" x2={cx - 11} y2="352" stroke="#3f3b33" strokeWidth="0.95" />
                  <line x1={cx - 3} y1="190" x2={cx - 3} y2="352" stroke="#57534a" strokeWidth="0.45" strokeOpacity="0.6" />
                  <line x1={cx + 3} y1="190" x2={cx + 3} y2="352" stroke="#57534a" strokeWidth="0.45" strokeOpacity="0.6" />
                  <line x1={cx + 9} y1="190" x2={cx + 11} y2="352" stroke="#3f3b33" strokeWidth="0.95" />
                  <rect
                    x={cx - 14}
                    y="352"
                    width="28"
                    height="8"
                    stroke="#3f3b33"
                    strokeWidth="0.9"
                  />
                </g>
              ))}

              {/* Stylobate Stepped Plinth */}
              <rect x="86" y="360" width="468" height="10" stroke="#3f3b33" strokeWidth="1" />
              <rect x="74" y="370" width="492" height="11" stroke="#3f3b33" strokeWidth="1" />
              <rect x="62" y="381" width="516" height="12" stroke="#3f3b33" strokeWidth="1.1" />

              {/* Perspective Axis Lines */}
              <line x1="320" y1="45" x2="320" y2="415" stroke="#885e24" strokeWidth="0.6" strokeDasharray="4 4" />
              <circle cx="320" cy="260" r="145" stroke="#c69b57" strokeWidth="0.6" strokeOpacity="0.4" strokeDasharray="2 4" />
            </svg>

            <div className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#6c665b]">
              <span>Axial Colonnade Study</span>
              <span>Sector 126 · Mohali</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
