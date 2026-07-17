import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink-950"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative flex h-20 w-20 items-center justify-center">
            <span className="absolute inset-0 rounded-full border-2 border-white/10" />
            <span className="absolute inset-0 rounded-full border-t-2 border-cyanx-400 animate-spinSlow" />
            <span className="font-display text-2xl font-extrabold heading-gradient">S</span>
          </div>
          <motion.p
            className="mt-5 font-display text-sm tracking-[0.35em] text-slate-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            SATHYA R
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
