import React from 'react';
import { motion } from 'framer-motion';
import { DRIVE_TIMES } from '../data/meraquiData';

export default function LocationSection() {
  return (
    <section
      id="location"
      className="relative z-10 bg-[#fefefe] border-t border-[#57534a]/15 py-24 sm:py-32 px-6 sm:px-14 lg:px-20"
    >
      <div className="mx-auto max-w-[1320px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-14"
        >
          <p className="mrq-eyebrow mb-4">05 — THE LOCATION</p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.3rem] font-light text-[#3f3b33] leading-[1.08] mb-4">
            Sector 126, Airport Road, Mohali, Punjab 140301
          </h2>
          <p className="font-serif italic text-xl sm:text-2xl text-[#885e24] font-light">
            Seven minutes from the runway. A world from the noise.
          </p>
        </motion.div>

        {/* Styled Vector Map */}
        <div className="border border-[#57534a]/20 bg-[#f3efe6]/45 p-3 sm:p-6 mb-14">
          <img
            src="/images/location-map.svg"
            alt="Meraqui Location Map — Sector 126, Airport Road, Mohali"
            className="w-full h-auto object-contain"
          />
        </div>

        {/* Drive Times from AMX Group (3-column x 2-row hairline grid) */}
        <div>
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#885e24] mb-6">
            Drive Times From AMX Group
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#57534a]/20">
            {DRIVE_TIMES.map((item) => (
              <div
                key={item.place}
                className="border-r border-b border-[#57534a]/20 p-6 sm:p-8 flex items-baseline justify-between gap-4 bg-[#fefefe]"
              >
                <span className="font-serif text-3xl sm:text-4xl font-light text-[#c69b57]">
                  {item.time}
                </span>
                <span className="text-sm text-[#3f3b33] text-right">
                  {item.place}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
