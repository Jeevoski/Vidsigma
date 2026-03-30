import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export function LoadingScreen() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-8">
      {/* Animated gradient circle */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative mb-12"
      >
        {/* Outer circle */}
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1]
          }}
          transition={{
            rotate: { duration: 4, repeat: Infinity, ease: "linear" },
            scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }}
          className="w-48 h-48 rounded-full"
          style={{
            backgroundImage: 'linear-gradient(135deg, rgba(109, 85, 134, 0.3) 0%, rgba(177, 236, 248, 0.3) 50%, rgba(253, 208, 234, 0.3) 100%)'
          }}
        />

        {/* Middle circle */}
        <motion.div
          animate={{
            rotate: -360,
            scale: [1, 1.05, 1]
          }}
          transition={{
            rotate: { duration: 3, repeat: Infinity, ease: "linear" },
            scale: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }
          }}
          className="absolute inset-6 rounded-full"
          style={{
            backgroundImage: 'linear-gradient(135deg, rgba(109, 85, 134, 0.5) 0%, rgba(177, 236, 248, 0.5) 50%, rgba(253, 208, 234, 0.5) 100%)'
          }}
        />

        {/* Inner circle */}
        <div
          className="absolute inset-12 rounded-full flex items-center justify-center"
          style={{
            backgroundImage: 'linear-gradient(135deg, rgba(177, 236, 248, 0.8) 0%, rgba(109, 85, 134, 0.6) 100%)'
          }}
        >
          <motion.div
            animate={{
              rotate: [0, 90, 180, 270, 360],
              scale: [1, 1.2, 1, 1.2, 1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Sparkles className="w-8 h-8 text-purple-700" />
          </motion.div>
        </div>
      </motion.div>

      {/* Title */}
      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-3xl font-bold text-slate-800 mb-6"
      >
        Editorial Intelligence
      </motion.h2>

      {/* Status text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex flex-col items-center gap-4"
      >
        <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
          Analyzing Video...
        </p>

        {/* Animated dots */}
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 1, 0.3]
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut"
              }}
              className="w-2 h-2 rounded-full bg-slate-300"
            />
          ))}
        </div>
      </motion.div>

      {/* Mock progress bar at bottom */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="absolute bottom-32 left-1/2 -translate-x-1/2 w-64"
      >
        <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm rounded-full px-4 py-3 shadow-lg">
          <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center">
            <svg className="w-5 h-5 text-slate-600" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 0L16 6H11V14H9V6H4L10 0Z" />
            </svg>
          </div>
          <div className="flex-1">
            <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '75%' }}
                transition={{ duration: 2, ease: "easeInOut" }}
                className="h-full bg-gradient-to-r from-purple-600 to-pink-400 rounded-full"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
