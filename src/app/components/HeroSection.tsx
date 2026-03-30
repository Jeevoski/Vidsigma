import { motion } from 'motion/react';

export function HeroSection() {
  return (
    <section className="pt-48 pb-16 px-4 sm:px-8">
      <div className="max-w-[1280px] mx-auto">
        {/* Main heading */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center mb-6"
        >
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-slate-800 leading-[1.1] tracking-tight mb-2">
            Turn YouTube Videos into
          </h1>
          <h1
            className="text-4xl sm:text-6xl lg:text-7xl font-bold italic leading-[1.1] tracking-tight bg-clip-text text-transparent"
            style={{
              backgroundImage: 'linear-gradient(128deg, rgb(83, 58, 122) 0%, rgb(68, 137, 196) 52%, rgb(241, 124, 182) 100%)'
            }}
          >
            Smart Summaries
          </h1>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-slate-600 text-center max-w-2xl mx-auto leading-relaxed mb-12 sm:mb-16 px-4"
        >
          Paste a link and instantly extract key insights with AI. Save hours of watching and get straight to the value.
        </motion.p>
      </div>
    </section>
  );
}