import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export const HeritagePreloader: React.FC = () => {
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const seen = sessionStorage.getItem('dewadda_intro_seen');
      return !reduced && !seen;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem('dewadda_intro_seen', '1');
      } catch {
        // ignore storage errors
      }
      setVisible(false);
    }, 1050);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => {
            try {
              sessionStorage.setItem('dewadda_intro_seen', '1');
            } catch {
              // ignore
            }
            setVisible(false);
          }}
          className="fixed inset-0 z-[100] bg-[#FAF8F3] flex flex-col items-center justify-center px-6 cursor-pointer"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="rounded-sm overflow-hidden shadow-md ring-1 ring-[#8E161A]/15 mb-4"
          >
            <img
              src="/images/dewadda-logo-cropped.jpg"
              alt="Dewadda by Ivory Furniture"
              className="h-12 sm:h-14 w-auto object-contain block"
            />
          </motion.div>
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.45 }}
            className="text-[0.68rem] uppercase tracking-[0.28em] text-[#8E161A]"
          >
            Ivory Furnitures &amp; Wood Workers
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.75 }}
            transition={{ delay: 0.35, duration: 0.45 }}
            className="font-sinhala text-xs text-[#75472F] mt-2"
          >
            සියලුම ආකාරයේ ගෘහ භාණ්ඩ සහ ලී බඩු
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
