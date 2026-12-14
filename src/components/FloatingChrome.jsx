import React, { useEffect, useState } from 'react';
import { Mail, ArrowUpRight, X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FloatingChrome({ siteVisitOpen, setSiteVisitOpen }) {
  const [showTourPill, setShowTourPill] = useState(false);
  const [visitSubmitted, setVisitSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTourPill(window.scrollY > window.innerHeight * 2.5);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToEnquire = () => {
    const el = document.getElementById('enquire');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Bottom-right Floating Actions */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
        <AnimatePresence>
          {showTourPill && (
            <motion.button
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={() => setSiteVisitOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#c69b57] px-5 py-3 text-[11px] font-normal uppercase tracking-[0.2em] text-[#fefefe] shadow-lg transition-colors hover:bg-[#a37530]"
            >
              <span>Explore Virtual Tour</span>
              <ArrowUpRight size={14} />
            </motion.button>
          )}
        </AnimatePresence>

        <button
          onClick={scrollToEnquire}
          title="Enquire"
          aria-label="Enquire"
          className="mrq-enq-fab flex h-12 w-12 items-center justify-center rounded-full border border-[#c69b57] bg-[#fefefe]/90 text-[#885e24] shadow-md backdrop-blur-md transition-all duration-300 hover:bg-[#c69b57] hover:text-[#fefefe]"
        >
          <Mail size={18} strokeWidth={1.5} />
        </button>
      </div>

      {/* Site Visit / Virtual Tour Modal */}
      <AnimatePresence>
        {siteVisitOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#141311]/75 p-4 backdrop-blur-sm"
            onClick={() => setSiteVisitOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg border border-[#c69b57]/40 bg-[#f3efe6] p-8 sm:p-10 text-[#3f3b33] shadow-2xl"
            >
              <button
                onClick={() => setSiteVisitOpen(false)}
                className="absolute top-5 right-5 p-1 text-[#6c665b] hover:text-[#3f3b33]"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

              <p className="mrq-eyebrow mb-2">AMX Group Experience Centre</p>
              <h3 className="font-serif text-3xl sm:text-4xl font-light text-[#3f3b33] mb-3">
                Book a private site visit
              </h3>
              <p className="text-sm text-[#6c665b] mb-6 leading-relaxed">
                Schedule a guided walkthrough of the Experience Centre and scale
                model at Sector 126, Airport Road, Mohali.
              </p>

              {visitSubmitted ? (
                <div className="border border-[#c69b57]/40 bg-[#fefefe] p-6 text-center">
                  <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#c69b57]/15 text-[#885e24]">
                    <Check size={20} />
                  </div>
                  <p className="font-serif text-2xl text-[#3f3b33] mb-1">
                    Request Received
                  </p>
                  <p className="text-xs text-[#6c665b]">
                    Our AMX Group Concierge team will confirm your appointment shortly.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setVisitSubmitted(true);
                  }}
                  className="space-y-5"
                >
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-[#6c665b] mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full border-b border-[#57534a]/30 bg-transparent py-2 text-sm text-[#3f3b33] placeholder-[#918b7d] focus:border-[#c69b57] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.22em] text-[#6c665b] mb-1">
                        Telephone
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98XXX XXXXX"
                        className="w-full border-b border-[#57534a]/30 bg-transparent py-2 text-sm text-[#3f3b33] placeholder-[#918b7d] focus:border-[#c69b57] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.22em] text-[#6c665b] mb-1">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        required
                        className="w-full border-b border-[#57534a]/30 bg-transparent py-2 text-sm text-[#3f3b33] focus:border-[#c69b57] focus:outline-none"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="mt-4 w-full bg-[#57534a] py-3.5 text-xs uppercase tracking-[0.24em] text-[#fefefe] transition-colors hover:bg-[#3f3b33]"
                  >
                    Confirm Appointment →
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
