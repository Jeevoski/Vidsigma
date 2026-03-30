import { motion } from 'motion/react';

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="py-6 sm:py-8 px-4 sm:px-8 border-t border-slate-200 bg-white/50 backdrop-blur-sm"
    >
      <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-xs sm:text-sm text-slate-400 text-center sm:text-left">
          © 2024 VIDSIGMA. EDITORIAL INTELLIGENCE.
        </div>
        <div className="flex items-center gap-4 sm:gap-6">
          <a
            href="#"
            className="text-xs sm:text-sm text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-wider"
          >
            Twitter
          </a>
          <a
            href="#"
            className="text-xs sm:text-sm text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-wider"
          >
            LinkedIn
          </a>
          <a
            href="#"
            className="text-xs sm:text-sm text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-wider"
          >
            GitHub
          </a>
        </div>
      </div>
    </motion.footer>
  );
}