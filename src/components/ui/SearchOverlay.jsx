import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } },
};

const panelVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: 30, transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] } },
};

const SearchOverlay = ({ open, onClose }) => {
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      const timeout = setTimeout(() => {
        inputRef.current?.focus();
      }, 250);
      return () => clearTimeout(timeout);
    }
    return undefined;
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (open) {
      document.addEventListener('keydown', onKeyDown);
    }

    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center"
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={backdropVariants}
        >
          <div className="absolute inset-0 backdrop-blur-[18px] bg-[#0d0d11]/70" onClick={onClose} />
          <motion.div
            className="relative z-10 w-full max-w-3xl rounded-[32px] border border-white/10 bg-[linear-gradient(120deg,rgba(20,20,28,0.95),rgba(66,52,43,0.85))] px-6 py-10 text-white shadow-[0_40px_140px_-60px_rgba(0,0,0,0.7)] backdrop-blur-2xl sm:px-10"
            variants={panelVariants}
          >
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.6em] text-[#c8c1b6]">
                  Search Atelier
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-white/20 px-5 py-2 text-[0.65rem] uppercase tracking-[0.5em] text-[#f7f5f0] transition hover:border-white hover:bg-white/10"
                >
                  Close
                </button>
              </div>

              <div className="relative">
                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-[0.7rem] uppercase tracking-[0.5em] text-[#9e968b]">
                  Search
                </span>
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Silk evening coat, Atelier bag, capsule 07…"
                  className="w-full rounded-full border border-white/15 bg-transparent py-5 pl-32 pr-6 text-sm uppercase tracking-[0.4em] text-[#f7f5f0] placeholder:text-[#6f6960] focus:border-white focus:outline-none"
                />
              </div>

              <div className="space-y-5 text-[0.65rem] uppercase tracking-[0.45em] text-[#9e968b]">
                <p className="text-[#c8c1b6]">Popular Searches</p>
                <div className="flex flex-wrap gap-3">
                  {['Velvet Icons', 'Nightfall Capsule', 'Runway Motion', 'Atelier Appointments'].map(
                    (tag) => (
                      <button
                        key={tag}
                        type="button"
                        className="rounded-full border border-white/10 px-5 py-2 text-[#f7f5f0] transition hover:border-white hover:bg-white/10"
                      >
                        {tag}
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchOverlay;

