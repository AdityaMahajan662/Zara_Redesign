import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const navLinks = [
  { label: 'Women', href: '#women' },
  { label: 'Men', href: '#men' },
  { label: 'Studio', href: '#studio' },
  { label: 'Runway', href: '#runway' },
  { label: 'Editorial', href: '#editorial' },
];

const menuVariants = {
  hidden: { opacity: 0, y: '-10%', scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    y: '-5%',
    scale: 0.98,
    transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
  },
};

const Navbar = ({ onSearchClick = () => {} }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  const scrollToSection = (target) => {
    if (typeof window === 'undefined') return;
    const selector = target.startsWith('#') ? target : `#${target}`;

    if (window.__locomotive?.scrollTo) {
      window.__locomotive.scrollTo(selector, { duration: 1.2, offset: 0 });
    } else {
      const el = document.querySelector(selector);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleNavClick = (href) => {
    scrollToSection(href);
    closeMenu();
  };

  const handleSignInClick = () => {
    scrollToSection('#signin');
    closeMenu();
  };

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <motion.nav
      className="fixed inset-x-0 top-0 z-50 px-5 pt-3 sm:px-8"
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between rounded-full border border-white/20 bg-[linear-gradient(120deg,rgba(16,16,22,0.92),rgba(66,52,43,0.82))] px-6 py-3.5 text-white shadow-[0_16px_60px_-26px_rgba(0,0,0,0.65)] backdrop-blur-2xl sm:px-10 sm:py-4">
        <div className="flex flex-1 items-center gap-4 text-[0.62rem] uppercase tracking-[0.5em] sm:text-xs">
          <button
            onClick={toggleMenu}
            className="rounded-full border border-white/30 px-4 py-2 transition hover:border-white hover:bg-white/10"
            aria-expanded={menuOpen}
            aria-controls="nav-menu"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
          <span className="hidden h-6 w-px bg-white/20 sm:block" />
          <span className="font-semibold tracking-[0.7em] text-[#f0d5b4]">
            Zara Atelier
          </span>
        </div>

        <ul className="hidden flex-1 items-center justify-center gap-6 text-[0.68rem] uppercase tracking-[0.5em] backdrop-blur-xl lg:flex">
          {navLinks.map(({ label, href }) => (
            <li key={label}>
              <button
                type="button"
                onClick={() => handleNavClick(href)}
                className="rounded-full px-4 py-2 transition-colors hover:bg-white/10 hover:text-[#f0d5b4]"
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex flex-1 items-center justify-end gap-3 text-xs uppercase tracking-[0.5em] sm:gap-6">
          <button
            type="button"
            onClick={onSearchClick}
            className="rounded-full border border-white/30 px-4 py-2 transition hover:border-white hover:bg-white/10"
          >
            Search
          </button>
          <button
            type="button"
            onClick={handleSignInClick}
            className="hidden rounded-full border border-white/30 px-4 py-2 transition hover:border-white hover:bg-white/10 sm:block"
          >
            Sign In
          </button>
          <button className="rounded-full bg-white/90 px-4 py-2 text-[#181818] transition hover:bg-white">
            Bag
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="nav-menu"
            className="fixed inset-0 z-40 bg-[linear-gradient(140deg,rgba(12,12,16,0.94),rgba(68,52,41,0.82))] text-[#f7f5f0] backdrop-blur-[30px]"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={menuVariants}
          >
            <div className="mx-auto flex h-full max-w-5xl flex-col justify-between px-8 py-16 sm:px-12">
              <div className="space-y-10">
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase tracking-[0.6em] text-[#b9b4ab]">
                    Navigation
                  </p>
                  <button
                    onClick={closeMenu}
                    className="rounded-full border border-white/30 px-5 py-2 text-xs uppercase tracking-[0.6em] transition hover:border-white hover:bg-white/10"
                  >
                    Close
                  </button>
                </div>

                <div className="grid gap-8 sm:grid-cols-2">
                  {navLinks.map(({ label, href }, index) => (
                    <motion.button
                      type="button"
                      key={label}
                      onClick={() => handleNavClick(href)}
                      className="group flex flex-col gap-3 border-b border-white/10 pb-6 text-3xl uppercase tracking-[0.4em] sm:text-4xl"
                      initial={{ opacity: 0, y: 32 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.1 + index * 0.05,
                        duration: 0.6,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <span>{label}</span>
                      <span className="text-xs font-light uppercase tracking-[0.55em] text-[#d0c7b9] opacity-0 transition group-hover:opacity-100">
                        Explore
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-8 border-t border-white/10 pt-8 text-xs uppercase tracking-[0.45em] text-[#b9b4ab] sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-4">
                  <span className="transition hover:text-[#f0d5b4]">Lookbook</span>
                  <span className="transition hover:text-[#f0d5b4]">Campaign</span>
                  <span className="transition hover:text-[#f0d5b4]">Flagships</span>
                </div>
                <div className="flex flex-wrap gap-4 text-[0.65rem] text-[#8f867b]">
                  <span>Madrid</span>
                  <span>Paris</span>
                  <span>Milan</span>
                  <span>Tokyo</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;