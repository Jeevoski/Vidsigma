import { motion } from 'motion/react';
import { Play, Check, Clock, Copy, Download, Sparkles, TrendingUp, Users } from 'lucide-react';
import { useState } from 'react';
import jsPDF from 'jspdf';

interface ResultsScreenProps {
  videoUrl: string;
  summary: string;
  videoId: string;
  errorMessage: string;
  onRegenerate: () => void;
}

function splitSummaryPoints(summaryText: string): string[] {
  return summaryText
    .split(/\n+/)
    .map((line) => line.replace(/^[-*\d.\s]+/, '').trim())
    .filter(Boolean)
    .slice(0, 6);
}

function getYoutubeThumbnail(videoId: string): string {
  if (!videoId) {
    return 'https://images.unsplash.com/photo-1622408291195-1a02a27c92c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHZhbGxleSUyMGxhbmRzY2FwZSUyMHN1bnNldHxlbnwxfHx8fDE3NzQ4OTA2MzR8MA&ixlib=rb-4.1.0&q=80&w=1080';
  }
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}

export function ResultsScreen({ videoUrl, summary, videoId, errorMessage, onRegenerate }: ResultsScreenProps) {
  const [copyState, setCopyState] = useState<'idle' | 'copied'>('idle');
  const summaryPoints = splitSummaryPoints(summary);

  const summaryText = errorMessage ? 'No summary available due to an API error.' : (summary || 'Waiting for summary output...');

  const handleCopy = async () => {
    if (!summaryText) {
      return;
    }

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopyState('copied');
      setTimeout(() => setCopyState('idle'), 1800);
    } catch {
      setCopyState('idle');
    }
  };

  const handleDownloadPdf = () => {
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const margin = 40;
    const pageWidth = doc.internal.pageSize.getWidth();
    const maxWidth = pageWidth - margin * 2;

    doc.setFontSize(16);
    doc.text('VidSigma Summary', margin, 56);

    doc.setFontSize(10);
    doc.text(`Video URL: ${videoUrl || 'N/A'}`, margin, 78, { maxWidth });
    doc.text(`Video ID: ${videoId || 'N/A'}`, margin, 94, { maxWidth });

    doc.setFontSize(12);
    const wrappedText = doc.splitTextToSize(summaryText, maxWidth);
    doc.text(wrappedText, margin, 126, { maxWidth });

    doc.save(`vidsigma-summary-${videoId || 'video'}.pdf`);
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Summary Dashboard Badge */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="inline-flex items-center gap-2 mb-6"
        >
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400/40" />
            <div className="w-3 h-3 rounded-full bg-cyan-400/40" />
            <div className="w-3 h-3 rounded-full bg-purple-400/40" />
          </div>
          <div className="bg-white rounded-full px-3 py-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">
              Summary Dashboard
            </span>
          </div>
        </motion.div>

        <div className="space-y-6">
          {/* Video Section */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
          >
            <div className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                {/* Video Thumbnail */}
                <div className="relative w-full sm:w-64 h-36 rounded-xl overflow-hidden bg-slate-900 flex-shrink-0 group cursor-pointer">
                  <img
                    src={getYoutubeThumbnail(videoId)}
                    alt="Video thumbnail"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/90 flex items-center justify-center">
                      <Play className="w-5 h-5 sm:w-6 sm:h-6 text-slate-900 ml-1" fill="currentColor" />
                    </div>
                  </div>
                </div>

                {/* Video Info */}
                <div className="flex-1">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Intelligence Output
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 leading-tight">
                    {videoId ? `Summary for Video: ${videoId}` : 'Video Summary'}
                  </h2>
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      <span>{errorMessage ? 'Summary unavailable' : 'Summary generated'}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-4 h-4" />
                      <span className="max-w-[420px] truncate">{videoUrl || 'No URL submitted'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex gap-2 mt-6 border-b border-slate-200 overflow-x-auto">
                <button
                  className="px-4 py-2 font-semibold text-sm transition-all flex items-center gap-1.5 text-slate-900 border-b-2 border-purple-600"
                >
                  Short Summary
                </button>
              </div>
            </div>
          </motion.div>

          {/* Content Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {/* Key Insights */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="bg-gradient-to-br from-purple-50 to-white rounded-3xl border border-purple-100 p-4 sm:p-6"
            >
              <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <div className="w-1 h-5 bg-purple-600 rounded-full" />
                Key Insights
              </h3>
              <div className="space-y-3">
                {errorMessage && (
                  <InsightItem text={`Error: ${errorMessage}`} />
                )}
                {!errorMessage && summaryPoints.length === 0 && (
                  <InsightItem text="Summary was empty. Try another video URL." />
                )}
                {!errorMessage && summaryPoints.map((point) => (
                  <InsightItem key={point} text={point} />
                ))}
              </div>
            </motion.div>

            {/* Core Timestamps */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="bg-gradient-to-br from-cyan-50 to-white rounded-3xl border border-cyan-100 p-4 sm:p-6"
            >
              <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <div className="w-1 h-5 bg-cyan-600 rounded-full" />
                Core Timestamps
              </h3>
              <div className="space-y-3">
                <TimestampItem time="URL" label={videoUrl || 'No URL'} />
                <TimestampItem time="ID" label={videoId || 'Unknown'} />
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.18 }}
            className="bg-white rounded-3xl border border-slate-200 p-4 sm:p-6"
          >
            <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-purple-700" />
              Full AI Summary
            </h3>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-wrap">
              {summaryText}
            </p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex flex-wrap gap-3"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onRegenerate}
              className="px-4 sm:px-6 py-2.5 sm:py-3 rounded-full font-semibold text-xs sm:text-sm text-white flex items-center gap-2 shadow-md"
              style={{
                backgroundImage: 'linear-gradient(135deg, rgb(109, 85, 134) 0%, rgb(177, 236, 248) 50%, rgb(253, 208, 234) 100%)'
              }}
            >
              <Sparkles className="w-4 h-4" />
              <span className="hidden sm:inline">Regenerative Analysis</span>
              <span className="sm:hidden">Regenerate</span>
            </motion.button>
            <ActionButton
              icon={<Copy className="w-4 h-4" />}
              label={copyState === 'copied' ? 'Copied' : 'Copy Text'}
              onClick={handleCopy}
            />
            <ActionButton
              icon={<Download className="w-4 h-4" />}
              label="Download PDF"
              onClick={handleDownloadPdf}
            />
          </motion.div>

          {/* Bottom Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {/* Sentiment & Engagement Map */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="bg-white rounded-3xl border border-slate-200 p-4 sm:p-6"
            >
              <div className="text-xs font-bold text-purple-700 uppercase tracking-wider mb-3">
                Advanced Analytics
              </div>
              <h3 className="font-bold text-slate-900 mb-3">
                Sentiment & Engagement Map
              </h3>
              <p className="text-sm text-slate-600 mb-4">
                Deep learning analysis of audience response and key conceptual clusters within the video timeline.
              </p>
              <button className="text-sm text-purple-700 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                View Detailed Metrics
                <span>→</span>
              </button>
            </motion.div>

            {/* Recent Queries */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="rounded-3xl p-4 sm:p-6"
              style={{
                backgroundImage: 'linear-gradient(135deg, rgba(109, 85, 134, 0.1) 0%, rgba(177, 236, 248, 0.1) 50%, rgba(253, 208, 234, 0.1) 100%)'
              }}
            >
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-slate-600" />
                  <h3 className="font-bold text-slate-900 text-sm">
                    Recent Queries
                  </h3>
                </div>
                <p className="text-xs text-slate-600 mb-3">
                  Access your previously analyzed transcripts and notes.
                </p>
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 border-2 border-white" />
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-blue-400 border-2 border-white" />
                  <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center">
                    <span className="text-xs font-bold text-slate-600">+2</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InsightItem({ text }: { text: string }) {
  return (
    <div className="flex gap-2 items-start">
      <div className="mt-1 w-4 h-4 rounded-full bg-purple-600/10 flex items-center justify-center flex-shrink-0">
        <Check className="w-3 h-3 text-purple-600" />
      </div>
      <p className="text-sm text-slate-700 leading-relaxed">{text}</p>
    </div>
  );
}

function TimestampItem({ time, label }: { time: string; label: string }) {
  return (
    <button className="flex items-center gap-3 w-full text-left hover:bg-white/50 rounded-lg p-2 transition-colors group">
      <div className="font-mono text-sm font-bold text-purple-700 bg-purple-100 px-2 py-1 rounded">
        {time}
      </div>
      <span className="text-sm text-slate-700 group-hover:text-slate-900">{label}</span>
    </button>
  );
}

function ActionButton({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="px-4 py-3 rounded-full bg-white border border-slate-200 font-semibold text-sm text-slate-700 flex items-center gap-2 hover:bg-slate-50 transition-colors shadow-sm"
    >
      {icon}
      {label}
    </motion.button>
  );
}