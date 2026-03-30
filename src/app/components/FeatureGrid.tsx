import { motion } from 'motion/react';
import { FileEdit, Globe, Zap, Layers } from 'lucide-react';

export function FeatureGrid() {
  return (
    <section className="px-4 sm:px-8 pb-20">
      <div className="max-w-[1280px] mx-auto">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6"
        >
          {/* Large Card - Context-Aware Insights */}
          <motion.div
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="md:col-span-7 bg-white backdrop-blur-xl rounded-3xl border border-white/80 shadow-[0px_20px_40px_0px_rgba(47,51,52,0.04)] p-6 sm:p-10 relative overflow-hidden"
          >
            <div className="relative z-10">
              <div className="text-xs font-bold text-purple-700 uppercase tracking-wider mb-3 sm:mb-4">
                Visual Intelligence
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-3 sm:mb-4">
                Context-Aware Insights
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-md">
                Our AI doesn't just transcribe; it understands visual cues, charts, and diagrams to give you a complete picture.
              </p>
            </div>
          </motion.div>

          {/* Small Card - Editorial Style */}
          <motion.div
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="md:col-span-5 bg-slate-50 rounded-3xl border border-slate-200/10 shadow-[0px_20px_40px_0px_rgba(47,51,52,0.02)] p-6 sm:p-10 flex flex-col justify-between min-h-[280px] sm:min-h-[400px]"
          >
            <div className="bg-white rounded-2xl shadow-sm w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center">
              <FileEdit className="w-5 h-5 sm:w-6 sm:h-6 text-teal-700" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-800 mb-3">
                Editorial Style
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
                Summaries are crafted into beautiful, readable articles. Perfect for newsletters or personal archives.
              </p>
              <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: '66.67%',
                    backgroundImage: 'linear-gradient(133.807deg, rgb(109, 85, 134) 0%, rgb(177, 236, 248) 50%, rgb(253, 208, 234) 100%)'
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* Bottom Row Cards */}
          <FeatureCard
            icon={<Globe className="w-4 h-4 sm:w-5 sm:h-5 text-purple-800" />}
            title="Global Reach"
            description="Translate any YouTube video from 50+ languages into clear English insights instantly."
          />

          <FeatureCard
            icon={<Layers className="w-4 h-4 sm:w-5 sm:h-5 text-purple-700" />}
            title="Omni-Sync"
            description="Export your summaries directly to Notion, Obsidian, or Slack with one click."
          />

          <motion.div
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="md:col-span-4 rounded-3xl shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)] p-6 sm:p-8 relative overflow-hidden min-h-[190px]"
            style={{
              backgroundImage: 'linear-gradient(135deg, rgb(109, 85, 134) 0%, rgb(177, 236, 248) 50%, rgb(253, 208, 234) 100%)'
            }}
          >
            <div className="bg-white/20 backdrop-blur-sm rounded-lg w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center mb-4">
              <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-3">
              Hyper-Fast
            </h3>
            <p className="text-white/90 text-sm leading-relaxed">
              A 2-hour podcast analyzed in under 15 seconds. Efficiency redefined for the modern learner.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="md:col-span-4 bg-white backdrop-blur-xl rounded-3xl border border-white/80 shadow-[0px_20px_40px_0px_rgba(47,51,52,0.04)] p-6 sm:p-8 min-h-[190px]"
    >
      <div className="bg-slate-50 rounded-lg w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center mb-4 sm:mb-6">
        {icon}
      </div>
      <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-2 sm:mb-3">
        {title}
      </h3>
      <p className="text-sm text-slate-600 leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}