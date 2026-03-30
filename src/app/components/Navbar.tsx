import { motion } from 'motion/react';

interface NavbarProps {
  showGetStarted?: boolean;
  onHomeClick?: () => void;
}

export function Navbar({ showGetStarted = true, onHomeClick }: NavbarProps) {
  const handleHomeNavigation = () => {
    if (onHomeClick) {
      onHomeClick();
      return;
    }
    window.location.href = '/';
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/70 border-b border-white/20"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-20 grid grid-cols-[1fr_auto_1fr] items-center">
        {/* Logo */}
        <button
          onClick={handleHomeNavigation}
          className="justify-self-start font-bold text-xl sm:text-2xl text-slate-900 tracking-tight"
        >
          VidSigma
        </button>

        {/* Nav Links */}
        <div className="flex items-center gap-4 sm:gap-8 justify-self-center">
          <button
            onClick={handleHomeNavigation}
            className="text-sm text-slate-900 font-semibold pb-1.5 border-b-2 border-purple-600 tracking-wide"
          >
            Home
          </button>
        </div>

        {/* Right Section */}
        <div className="justify-self-end">
          {showGetStarted && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleHomeNavigation}
              className="px-4 sm:px-6 py-2 sm:py-2.5 rounded-full font-semibold text-xs sm:text-sm text-white shadow-lg"
              style={{
                backgroundImage: 'linear-gradient(135deg, rgb(109, 85, 134) 0%, rgb(177, 236, 248) 50%, rgb(253, 208, 234) 100%)'
              }}
            >
              Get Started
            </motion.button>
          )}
        </div>
      </div>
    </motion.nav>
  );
}