import { motion } from 'motion/react';
import { Link, Sparkles } from 'lucide-react';
import { useState } from 'react';

interface InputSectionProps {
  onSubmit: (url: string) => void;
}

export function InputSection({ onSubmit }: InputSectionProps) {
  const [url, setUrl] = useState('');

  const handleSubmit = () => {
    if (url.trim()) {
      onSubmit(url);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="w-full max-w-3xl mx-auto space-y-4 sm:space-y-6 px-4"
    >
      {/* Input Container */}
      <div className="relative">
        {/* Gradient blur background */}
        <div
          className="absolute -inset-1 rounded-full blur opacity-10"
          style={{
            backgroundImage: 'linear-gradient(135deg, rgb(109, 85, 134) 0%, rgb(177, 236, 248) 50%, rgb(253, 208, 234) 100%)'
          }}
        />

        {/* Input Field */}
        <div className="relative bg-white rounded-full shadow-[0px_20px_40px_0px_rgba(47,51,52,0.06)] border border-white/50 p-2 sm:p-2.5 flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
          <div className="hidden sm:block pl-2">
            <Link className="w-[60px] h-2.5 text-slate-400" />
          </div>

          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Paste YouTube URL here..."
            className="flex-1 w-full text-base sm:text-lg font-medium text-slate-500 placeholder:text-slate-400 bg-transparent outline-none px-4 sm:px-0"
          />

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSubmit}
            className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-sm sm:text-base text-white shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)] flex items-center justify-center gap-2"
            style={{
              backgroundImage: 'linear-gradient(134.743deg, rgb(109, 85, 134) 0%, rgb(177, 236, 248) 50%, rgb(253, 208, 234) 100%)'
            }}
          >
            Summarize Now
            <Sparkles className="w-4 sm:w-5 h-4 sm:h-5" />
          </motion.button>
        </div>
      </div>

      {/* Feature badges */}
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        <FeatureBadge text="Instant Analysis" />
        <FeatureBadge text="Timestamped Key Points" />
        <FeatureBadge text="Multi-Language" />
      </div>
    </motion.div>
  );
}

function FeatureBadge({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-1">
      <svg className="w-3 h-3" viewBox="0 0 11.6667 11.6667" fill="none">
        <path
          d="M5.01667 8.51667L9.12917 4.40417L8.3125 3.5875L5.01667 6.88333L3.35417 5.22083L2.5375 6.0375L5.01667 8.51667V8.51667M5.83333 11.6667C5.02639 11.6667 4.26806 11.5135 3.55833 11.2073C2.84861 10.901 2.23125 10.4854 1.70625 9.96042C1.18125 9.43542 0.765625 8.81806 0.459375 8.10833C0.153125 7.39861 0 6.64028 0 5.83333C0 5.02639 0.153125 4.26806 0.459375 3.55833C0.765625 2.84861 1.18125 2.23125 1.70625 1.70625C2.23125 1.18125 2.84861 0.765625 3.55833 0.459375C4.26806 0.153125 5.02639 0 5.83333 0C6.64028 0 7.39861 0.153125 8.10833 0.459375C8.81806 0.765625 9.43542 1.18125 9.96042 1.70625C10.4854 2.23125 10.901 2.84861 11.2073 3.55833C11.5135 4.26806 11.6667 5.02639 11.6667 5.83333C11.6667 6.64028 11.5135 7.39861 11.2073 8.10833C10.901 8.81806 10.4854 9.43542 9.96042 9.96042C9.43542 10.4854 8.81806 10.901 8.10833 11.2073C7.39861 11.5135 6.64028 11.6667 5.83333 11.6667V11.6667M5.83333 10.5C7.13611 10.5 8.23958 10.0479 9.14375 9.14375C10.0479 8.23958 10.5 7.13611 10.5 5.83333C10.5 4.53056 10.0479 3.42708 9.14375 2.52292C8.23958 1.61875 7.13611 1.16667 5.83333 1.16667C4.53056 1.16667 3.42708 1.61875 2.52292 2.52292C1.61875 3.42708 1.16667 4.53056 1.16667 5.83333C1.16667 7.13611 1.61875 8.23958 2.52292 9.14375C3.42708 10.0479 4.53056 10.5 5.83333 10.5V10.5M5.83333 5.83333V5.83333V5.83333V5.83333V5.83333V5.83333V5.83333V5.83333V5.83333V5.83333"
          fill="#AFB2B3"
        />
      </svg>
      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
        {text}
      </span>
    </div>
  );
}