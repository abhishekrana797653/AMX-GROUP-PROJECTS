import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import IntroGate from './components/IntroGate';
import SiteHeader from './components/SiteHeader';
import HeroScene from './components/HeroScene';
import EthosSection from './components/EthosSection';
import MaestrosSection from './components/MaestrosSection';
import ArchitectureSection from './components/ArchitectureSection';
import AmenitiesSection from './components/AmenitiesSection';
import LocationSection from './components/LocationSection';
import FooterSection from './components/FooterSection';
import FloatingChrome from './components/FloatingChrome';

export default function App() {
  const [introVisible, setIntroVisible] = useState(true);
  const [siteVisitOpen, setSiteVisitOpen] = useState(false);
  const [infoTab, setInfoTab] = useState(null);

  useEffect(() => {
    document.body.style.overflow = introVisible ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [introVisible]);

  return (
    <div className="min-h-screen bg-[#fefefe] text-[#3f3b33] selection:bg-[#c69b57]/25">
      <IntroGate
        visible={introVisible}
        onEnter={() => setIntroVisible(false)}
      />

      <SiteHeader onOpenInfo={(tab) => setInfoTab(tab)} />

      <main>
        <HeroScene />
        <EthosSection />
        <MaestrosSection />
        <ArchitectureSection />
        <AmenitiesSection />
        <LocationSection />
      </main>

      <FooterSection onOpenSiteVisit={() => setSiteVisitOpen(true)} />

      <FloatingChrome
        siteVisitOpen={siteVisitOpen}
        setSiteVisitOpen={setSiteVisitOpen}
      />

      {/* Blog / Media Editorial Modal */}
      <AnimatePresence>
        {infoTab && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#141311]/75 p-4 backdrop-blur-sm"
            onClick={() => setInfoTab(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl border border-[#c69b57]/40 bg-[#f3efe6] p-8 sm:p-10 text-[#3f3b33] shadow-2xl"
            >
              <button
                onClick={() => setInfoTab(null)}
                className="absolute top-5 right-5 p-1 text-[#6c665b] hover:text-[#3f3b33]"
                aria-label="Close"
              >
                <X size={20} />
              </button>
              <p className="mrq-eyebrow mb-2">
                {infoTab === 'blog' ? 'AMX Group Journal' : 'Press & Media'}
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-light mb-4">
                {infoTab === 'blog'
                  ? 'Notes on the Greek Art of Living'
                  : 'AMX Group in the Press'}
              </h3>
              <div className="space-y-4 border-t border-[#57534a]/20 pt-5 text-sm text-[#57534a]">
                {infoTab === 'blog' ? (
                  <>
                    <div className="border-b border-[#57534a]/15 pb-3">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#885e24]">
                        Architecture
                      </p>
                      <p className="font-serif text-xl text-[#3f3b33]">
                        Why classical proportion still governs quiet luxury
                      </p>
                    </div>
                    <div className="border-b border-[#57534a]/15 pb-3">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#885e24]">
                        Landscape
                      </p>
                      <p className="font-serif text-xl text-[#3f3b33]">
                        Designing a car-free botanical ground plane on Airport
                        Road
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="border-b border-[#57534a]/15 pb-3">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#885e24]">
                        Milestone
                      </p>
                      <p className="font-serif text-xl text-[#3f3b33]">
                        AMX Group unveils its flagship luxury residences at
                        Sector 126, Mohali
                      </p>
                    </div>
                    <div className="border-b border-[#57534a]/15 pb-3">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#885e24]">
                        Design
                      </p>
                      <p className="font-serif text-xl text-[#3f3b33]">
                        Six celebrated practices unite for AMX Group&apos;s
                        flagship address
                      </p>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
