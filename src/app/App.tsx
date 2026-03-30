import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { InputSection } from './components/InputSection';
import { FeatureGrid } from './components/FeatureGrid';
import { LoadingScreen } from './components/LoadingScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { Footer } from './components/Footer';
import { FluidBackground } from './components/FluidBackground';

type AppState = 'home' | 'loading' | 'results';

interface SummarizeResponse {
  status: 'success' | 'error';
  video_id?: string;
  summary?: string;
  message?: string;
}

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

export default function App() {
  const [appState, setAppState] = useState<AppState>('home');
  const [videoUrl, setVideoUrl] = useState('');
  const [summary, setSummary] = useState('');
  const [videoId, setVideoId] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const goHome = () => {
    setAppState('home');
  };

  const handleSubmit = async (url: string) => {
    setVideoUrl(url);
    setAppState('loading');
    setErrorMessage('');
    setSummary('');
    setVideoId('');

    try {
      const response = await fetch(`${API_BASE_URL}/summarize`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ url })
      });

      const data: SummarizeResponse = await response.json();

      if (!response.ok || data.status !== 'success') {
        throw new Error(data.message || 'Failed to summarize video.');
      }

      setSummary(data.summary || 'No summary returned.');
      setVideoId(data.video_id || '');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Something went wrong while summarizing the video.';
      setErrorMessage(message);
    } finally {
      setAppState('results');
    }
  };

  return (
    <div className="min-h-screen bg-white relative overflow-x-hidden">
      <FluidBackground />
      <div className="pointer-events-none fixed inset-0 z-[1]">
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.10) 38%, rgba(198,210,232,0.08) 100%)' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {appState === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Navbar showGetStarted onHomeClick={goHome} />
              <HeroSection />
              <div className="px-8 pb-12">
                <InputSection onSubmit={handleSubmit} />
              </div>
              <FeatureGrid />
              <Footer />
            </motion.div>
          )}

          {appState === 'loading' && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Navbar showGetStarted={false} onHomeClick={goHome} />
              <LoadingScreen />
              <Footer />
            </motion.div>
          )}

          {appState === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Navbar showGetStarted={false} onHomeClick={goHome} />
              <ResultsScreen
                videoUrl={videoUrl}
                summary={summary}
                videoId={videoId}
                errorMessage={errorMessage}
                onRegenerate={() => {
                  if (videoUrl) {
                    handleSubmit(videoUrl);
                  }
                }}
              />
              <Footer />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}