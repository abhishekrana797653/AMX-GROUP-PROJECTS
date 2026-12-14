import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function IntroGate({ visible, onEnter }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-gate"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, #fefefe 0%, #f3efe6 65%, #eae3d5 100%)',
          }}
        >
          {/* Classical sky line-art */}
          <img
            src="/images/intro-sky.svg"
            alt=""
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
          />

          {/* Thin outer gold architectural frame */}
          <div className="pointer-events-none absolute inset-4 sm:inset-7 border border-[#c69b57]/40" />
          <div className="pointer-events-none absolute inset-5 sm:inset-8 border border-[#c69b57]/20" />

          {/* Left classical statue line-art (Athena) */}
          <motion.img
            src="/images/intro-athena.svg"
            alt=""
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 0.55, x: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute bottom-0 left-2 sm:left-10 h-[52vh] sm:h-[68vh] w-auto object-contain select-none"
          />

          {/* Right classical statue line-art (Apollo) */}
          <motion.img
            src="/images/intro-apollo.svg"
            alt=""
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 0.55, x: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute bottom-0 right-2 sm:right-10 h-[52vh] sm:h-[68vh] w-auto object-contain select-none"
          />

          {/* Center composition */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center text-center px-6 max-w-2xl"
          >
            <img
              src="/images/intro-mark.svg"
              alt="AMX Group Emblem"
              className="h-14 w-auto mb-6 opacity-90"
            />

            <p className="text-[11px] uppercase tracking-[0.38em] text-[#885e24] mb-4">
              AMX Group · Mohali
            </p>

            <h1 className="font-serif text-5xl sm:text-7xl md:text-[5.25rem] font-light tracking-[0.24em] text-[#3f3b33] leading-none mb-5">
              AMX GROUP
            </h1>

            <div className="w-24 h-px bg-[#c69b57]/60 mb-5" />

            <p className="text-[11px] sm:text-xs uppercase tracking-[0.34em] text-[#6c665b] mb-10">
              Majestic · Mesmerising · Marvellous
            </p>

            <button
              onClick={onEnter}
              className="group inline-flex items-center gap-3 rounded-full border border-[#c69b57] bg-[#fefefe]/80 px-9 py-3.5 text-xs uppercase tracking-[0.26em] text-[#3f3b33] backdrop-blur-sm transition-all duration-500 hover:bg-[#c69b57] hover:text-[#fefefe]"
            >
              <span>Explore</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
