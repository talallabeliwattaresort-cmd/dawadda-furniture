import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export const HeritagePreloader: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const seen = sessionStorage.getItem('kadalla_intro_seen');
    if (reduced || seen) return;

    setVisible(true);
    sessionStorage.setItem('kadalla_intro_seen', '1');
    const timer = setTimeout(() => setVisible(false), 1150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#FAF8F3] flex flex-col items-center justify-center"
          aria-hidden="true"
        >
          <svg width="72" height="72" viewBox="0 0 64 64" fill="none" className="mb-5">
            <motion.circle
              cx="32"
              cy="32"
              r="28"
              stroke="#B49361"
              strokeWidth="0.9"
              initial={{ pathLength: 0, opacity: 0.3 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.85, ease: 'easeInOut' }}
            />
            <motion.path
              d="M32 8 C36 20 44 28 56 32 C44 36 36 44 32 56 C28 44 20 36 8 32 C20 28 28 20 32 8 Z"
              stroke="#4B211A"
              strokeWidth="1.2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, ease: 'easeInOut' }}
            />
            <circle cx="32" cy="32" r="3" fill="#B49361" />
          </svg>
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="font-serif text-xl tracking-[0.38em] text-[#4B211A]"
          >
            KADALLA
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.75 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="font-sinhala text-xs text-[#75472F] mt-2"
          >
            අපේ උරුමය. අපේ නිර්මාණය.
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
