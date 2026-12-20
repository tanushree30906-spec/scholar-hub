import React, { useState } from 'react';
import { WifiOff, CheckCircle2, Info, ChevronDown, ChevronUp, Sparkles, BookOpen, HelpCircle } from 'lucide-react';

interface OfflineIndicatorProps {
  isOnline: boolean;
  isSimulatedOffline?: boolean;
  onToggleSimulatedOffline?: () => void;
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({
  isOnline,
  isSimulatedOffline = false,
  onToggleSimulatedOffline,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (isOnline) {
    return null;
  }

  return (
    <div className="bg-gradient-to-r from-amber-600 via-amber-700 to-orange-700 text-white shadow-md border-b border-amber-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-200 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
            </span>
            <div className="flex items-center gap-1.5 font-medium">
              <WifiOff className="w-4 h-4 text-amber-200" />
              <span>
                {isSimulatedOffline ? (
                  <strong>Offline Simulation Mode Active</strong>
                ) : (
                  <strong>Offline Mode Active</strong>
                )}
                <span className="hidden sm:inline"> — Running directly from browser Cache Storage without internet</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/15 hover:bg-white/25 rounded-md font-mono text-xs transition"
            >
              <Info className="w-3.5 h-3.5 text-amber-200" />
              <span>Offline Features</span>
              {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>

            {onToggleSimulatedOffline && (
              <button
                onClick={onToggleSimulatedOffline}
                className="px-2.5 py-1 bg-amber-900/60 hover:bg-amber-900/90 text-amber-100 rounded-md font-mono text-xs border border-amber-400/30 transition"
              >
                {isSimulatedOffline ? 'Resume Online' : 'Simulate Offline'}
              </button>
            )}
          </div>
        </div>

        {/* Expandable Offline Capability Details */}
        {isExpanded && (
          <div className="mt-3 pt-3 border-t border-amber-500/40 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="flex items-start gap-2 bg-black/20 p-2.5 rounded-lg">
              <Sparkles className="w-4 h-4 text-amber-300 mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-white">On-Device Academic AI Solver</p>
                <p className="text-amber-100 text-[11px] mt-0.5">
                  Calculates calculus proofs, dynamic programming, and circuit formulas instantly offline.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2 bg-black/20 p-2.5 rounded-lg">
              <BookOpen className="w-4 h-4 text-amber-300 mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-white">Lecture Transcripts & Notes</p>
                <p className="text-amber-100 text-[11px] mt-0.5">
                  Read full text transcripts, download formula cheat sheets, and practice exam notes.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2 bg-black/20 p-2.5 rounded-lg">
              <CheckCircle2 className="w-4 h-4 text-amber-300 mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-white">Interactive Quizzes & Syllabus</p>
                <p className="text-amber-100 text-[11px] mt-0.5">
                  Take full mock exams and track curriculum mastery. Scores are saved in local storage.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
