import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'ETHOS', target: 'ethos', type: 'scroll' },
  { label: 'ARCHITECTURE', target: 'architecture', type: 'scroll' },
  { label: 'AMENITIES', target: 'amenities', type: 'scroll' },
  { label: 'LOCATION', target: 'location', type: 'scroll' },
  { label: 'BLOG', target: 'blog', type: 'modal' },
  { label: 'MEDIA', target: 'media', type: 'modal' },
];

export default function SiteHeader({ onOpenInfo }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredTarget, setHoveredTarget] = useState(null);
  const [activeTarget, setActiveTarget] = useState(null);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
      }

      // Highlight the current section in view
      const scrollIds = ['ethos', 'architecture', 'amenities', 'location'];
      let current = null;
      for (const id of scrollIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= 120) {
            current = id;
          }
        }
      }
      setActiveTarget(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (item) => {
    setMobileOpen(false);
    if (item.type === 'modal') {
      onOpenInfo(item.target);
      return;
    }
    const el = document.getElementById(item.target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const pillTarget = hoveredTarget ?? activeTarget;

  return (
    <header className="mrq-header fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 sm:px-10">
        {/* Left: Butterfly mark + AMX GROUP */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-3 text-left focus:outline-none"
        >
          <img
            src="/images/optimized/logo-meraqui-64.webp"
            alt="AMX Group"
            className="h-9 w-9 object-contain"
          />
          <span className="font-serif text-xl sm:text-2xl tracking-[0.2em] text-[#3f3b33] font-light">
            AMX GROUP
          </span>
        </button>

        {/* Center Nav with Sliding Rounded Pill Hover/Active Indicator */}
        <nav
          className="hidden lg:flex items-center gap-1 rounded-full border border-[#57534a]/10 bg-[#fefefe]/60 px-2 py-1.5 backdrop-blur-sm"
          onMouseLeave={() => setHoveredTarget(null)}
        >
          {NAV_ITEMS.map((item) => {
            const isSelected = pillTarget === item.target;
            return (
              <button
                key={item.target}
                onMouseEnter={() => setHoveredTarget(item.target)}
                onClick={() => handleNavClick(item)}
                className={`relative px-4 py-1.5 rounded-full text-[12px] font-normal uppercase tracking-[0.16em] transition-colors duration-200 ${
                  isSelected
                    ? 'text-[#885e24]'
                    : 'text-[#3f3b33] hover:text-[#885e24]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="mrq-nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#c69b57]/60 bg-[#f3efe6] shadow-sm"
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: AMX Group Legacy + RERA */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex flex-col text-right">
            <span className="font-serif text-sm tracking-[0.2em] text-[#885e24]">
              AMX GROUP
            </span>
            <span className="text-[9px] uppercase tracking-[0.18em] text-[#918b7d]">
              Luxury Living
            </span>
          </div>
          <div className="h-6 w-px bg-[#57534a]/20" />
          <div className="hidden xl:flex flex-col text-right">
            <span className="text-[9px] uppercase tracking-[0.18em] text-[#918b7d]">
              RERA No.
            </span>
            <span className="text-[10px] tracking-[0.08em] text-[#57534a]">
              PBRERA-SAS81-PR1390-062026
            </span>
          </div>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 text-[#3f3b33]"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Gold scroll-progress bar along bottom edge */}
      <div
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#a37530] via-[#c69b57] to-[#dcb87c] origin-left transition-transform duration-75"
        style={{ width: '100%', transform: `scaleX(${scrollProgress})` }}
      />

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#fefefe]/95 backdrop-blur-md border-b border-[#57534a]/15 px-6 py-6 flex flex-col gap-3">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.target}
              onClick={() => handleNavClick(item)}
              className={`mrq-nav-link text-left px-4 py-2 rounded-full transition-colors ${
                activeTarget === item.target
                  ? 'bg-[#f3efe6] text-[#885e24] border border-[#c69b57]/50'
                  : ''
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3 border-t border-[#57534a]/15 flex items-center justify-between text-[10px] text-[#6c665b]">
            <span>AMX GROUP · RERA: PBRERA-SAS81-PR1390-062026</span>
          </div>
        </div>
      )}
    </header>
  );
}
