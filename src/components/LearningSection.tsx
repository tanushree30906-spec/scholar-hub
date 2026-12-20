import React, { useState, useRef, useEffect } from 'react';
import { VideoLecture, StudentProfile } from '../types';
import { VIDEO_LECTURES } from '../data/learningData';
import { downloadTextFile, triggerCelebration } from '../utils/helpers';
import { 
  Youtube, 
  FileText, 
  Headphones, 
  Volume2, 
  VolumeX, 
  Play, 
  Pause, 
  DownloadCloud, 
  Clock, 
  Wifi, 
  WifiOff, 
  ExternalLink, 
  BookOpen, 
  Sparkles, 
  CheckCircle2, 
  Check, 
  Search, 
  Layers, 
  SlidersHorizontal,
  ChevronRight,
  Maximize2,
  BarChart3
} from 'lucide-react';

interface LearningSectionProps {
  student: StudentProfile;
  onUpdateStudent?: (updated: StudentProfile) => void;
  onNavigateTab?: (tab: string) => void;
}

export const LearningSection: React.FC<LearningSectionProps> = ({ 
  student,
  onUpdateStudent,
  onNavigateTab,
}) => {
  // Filter video lectures by student's selected course
  const courseLectures = VIDEO_LECTURES.filter(
    (lec) => lec.courseId === student.courseId || lec.courseId === 'all'
  );

  const [activeLecture, setActiveLecture] = useState<VideoLecture>(
    courseLectures[0] || VIDEO_LECTURES[0]
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [currentSpeechSentence, setCurrentSpeechSentence] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'video' | 'pdf-transcript' | 'audio-summary'>('video');
  const [compressionProgress, setCompressionProgress] = useState<{ id: string; type: 'pdf' | 'audio'; status: 'idle' | 'compressing' | 'completed' }>({
    id: '',
    type: 'pdf',
    status: 'idle',
  });

  const speechSynthRef = useRef<SpeechSynthesis | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Toggle lecture completion & update learning study hours
  const handleToggleLectureCompletion = (lectureId: string) => {
    if (!onUpdateStudent) return;
    const currentCompleted = student.completedLectureIds || [];
    const isCompleted = currentCompleted.includes(lectureId);
    const updatedIds = isCompleted
      ? currentCompleted.filter((id) => id !== lectureId)
      : [...currentCompleted, lectureId];

    if (!isCompleted) {
      triggerCelebration();
    }

    const currentHours = student.learningStudyHours ?? 26.5;
    const newHours = isCompleted
      ? Math.max(0, Math.round((currentHours - 0.9) * 10) / 10)
      : Math.round((currentHours + 0.9) * 10) / 10;

    const currentSaved = student.bandwidthSavedMB ?? 880;
    const newSaved = isCompleted ? currentSaved : currentSaved + 350;

    onUpdateStudent({
      ...student,
      completedLectureIds: updatedIds,
      learningStudyHours: newHours,
      bandwidthSavedMB: newSaved,
    });
  };

  // Initialize Speech Synthesis for zero-data audio lecture playback
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      speechSynthRef.current = window.speechSynthesis;
    }

    return () => {
      if (speechSynthRef.current) {
        speechSynthRef.current.cancel();
      }
    };
  }, []);

  // Update active lecture when course changes
  useEffect(() => {
    const matching = VIDEO_LECTURES.find((l) => l.courseId === student.courseId);
    if (matching) {
      setActiveLecture(matching);
      handleStopAudio();
    }
  }, [student.courseId]);

  const handlePlayAudioSummary = (lecture: VideoLecture) => {
    if (!('speechSynthesis' in window)) {
      alert('Text-to-speech audio synthesis is not supported on this browser.');
      return;
    }

    if (isPlayingAudio) {
      handleStopAudio();
      return;
    }

    const synth = window.speechSynthesis;
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(lecture.audioSynthesisScript);
    utterance.rate = speechRate;
    utterance.pitch = 1.0;

    utterance.onstart = () => {
      setIsPlayingAudio(true);
      setCurrentSpeechSentence(`Playing compressed audio briefing: "${lecture.title}"`);
    };

    utterance.onend = () => {
      setIsPlayingAudio(false);
      setCurrentSpeechSentence('Audio playback completed.');
    };

    utterance.onerror = () => {
      setIsPlayingAudio(false);
    };

    utteranceRef.current = utterance;
    synth.speak(utterance);
  };

  const handleStopAudio = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAudio(false);
  };

  const handleRateChange = (newRate: number) => {
    setSpeechRate(newRate);
    if (isPlayingAudio && utteranceRef.current) {
      handleStopAudio();
      setTimeout(() => {
        if (activeLecture) {
          handlePlayAudioSummary(activeLecture);
        }
      }, 100);
    }
  };

  // 1. Generate & Download Compressed PDF / Markdown Lecture Notes
  const handleDownloadPdfNotes = (lecture: VideoLecture) => {
    setCompressionProgress({ id: lecture.id, type: 'pdf', status: 'compressing' });

    setTimeout(() => {
      const header = `========================================================================
JANCONNECT COMPRESSED OFFLINE STUDY HANDOUT & TRANSCRIPT
========================================================================
Student Name:     ${student.name}
Roll Number:      ${student.rollNumber}
Institution:      ${student.college}
Enrolled Stream:  ${student.courseName}
Lecture Title:    ${lecture.title}
Instructor:       ${lecture.instructor}
Source Academy:   ${lecture.institution}
Original Video:   ${lecture.youtubeUrl} (Original Size: ${lecture.videoSizeEstimate})
Compressed File:  Markdown / PDF Format (Size: ${lecture.pdfNotesSize} - 99.5% Bandwidth Savings!)
Offline Status:   Verified Low-Bandwidth Academic Record
========================================================================

TIMESTAMPS & CURRICULUM OUTLINE:
${lecture.keyTimestamps.map((t) => `[${t.time}] ${t.topic}`).join('\n')}

========================================================================
FULL COMPRESSED TRANSCRIPT & FORMULA NOTES:
========================================================================
${lecture.lectureSummaryNotes}

========================================================================
AUDIO SYNOPSIS SCRIPT (FOR SCREEN READERS & OFFLINE RECALL):
${lecture.audioSynthesisScript}
========================================================================
`;

      const filename = `${lecture.topic.replace(/[^a-zA-Z0-9]/g, '_')}_Compressed_Lecture_Notes.md`;
      downloadTextFile(filename, header);

      if (onUpdateStudent) {
        onUpdateStudent({
          ...student,
          bandwidthSavedMB: (student.bandwidthSavedMB ?? 880) + 420,
        });
      }

      setCompressionProgress({ id: lecture.id, type: 'pdf', status: 'completed' });
      setTimeout(() => setCompressionProgress({ id: '', type: 'pdf', status: 'idle' }), 2000);
    }, 600);
  };

  // 2. Generate & Download Compressed Audio Lecture File
  const handleDownloadAudioScript = (lecture: VideoLecture) => {
    setCompressionProgress({ id: lecture.id, type: 'audio', status: 'compressing' });

    setTimeout(() => {
      const audioPackage = `========================================================================
JANCONNECT ULTRA-COMPRESSED AUDIO LECTURE PODCAST
========================================================================
Lecture Title:    ${lecture.title}
Instructor:       ${lecture.instructor} (${lecture.institution})
Bandwidth Mode:   Audio-Only (Saved ~${parseInt(lecture.videoSizeEstimate) - parseInt(lecture.compressedAudioSize)} MB compared to 1080p stream)
Audio Target:     Ultra-low bitrate speech synthesis (Size: ${lecture.compressedAudioSize})
Student ID:       ${student.name} | ${student.rollNumber} | ${student.college}
========================================================================

AUDIO LECTURE TRANSCRIPTION & TIMED NARRATIVE:
------------------------------------------------------------------------
${lecture.audioSynthesisScript}

------------------------------------------------------------------------
EXHAUSTIVE TECHNICAL CORE POINTS:
${lecture.lectureSummaryNotes}
========================================================================`;

      const filename = `${lecture.topic.replace(/[^a-zA-Z0-9]/g, '_')}_Audio_Podcast_Summary.txt`;
      downloadTextFile(filename, audioPackage);

      if (onUpdateStudent) {
        const listened = student.listenedAudioLectureIds || [];
        const updatedListened = listened.includes(lecture.id) ? listened : [...listened, lecture.id];
        onUpdateStudent({
          ...student,
          listenedAudioLectureIds: updatedListened,
          bandwidthSavedMB: (student.bandwidthSavedMB ?? 880) + 400,
        });
      }

      setCompressionProgress({ id: lecture.id, type: 'audio', status: 'completed' });
      setTimeout(() => setCompressionProgress({ id: '', type: 'audio', status: 'idle' }), 2000);
    }, 600);
  };

  const filteredLectures = courseLectures.filter((lec) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      lec.title.toLowerCase().includes(q) ||
      lec.topic.toLowerCase().includes(q) ||
      lec.instructor.toLowerCase().includes(q) ||
      lec.institution.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Top Banner: Low-Data Mode & YouTube Connectivity Indicator */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-5 border border-slate-800 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-600/90 text-white text-[11px] font-bold">
                <Youtube className="w-3.5 h-3.5" /> YouTube Academic Connected
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-semibold">
                <WifiOff className="w-3.5 h-3.5" /> Low-Net Compression Engine
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Course Video Lectures & Bandwidth Saver
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Curated university lectures for <span className="font-semibold text-white">{student.courseName}</span>. Convert high-bandwidth videos (450 MB+) into lightweight PDF notes or ultra-compressed audio podcasts for studying with limited mobile internet.
            </p>
          </div>

          {/* Quick Stat Pill */}
          <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl p-3 flex items-center gap-3 shrink-0">
            <div className="text-left">
              <div className="text-[10px] text-slate-300 font-medium uppercase">Bandwidth Compression</div>
              <div className="text-base font-extrabold font-mono text-emerald-400">97.5% Data Saved</div>
              <div className="text-[10px] text-slate-300">450 MB Video → 2.1 MB PDF</div>
            </div>
            <div className="h-8 w-px bg-white/20" />
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleDownloadPdfNotes(activeLecture)}
                className="px-3 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors cursor-pointer shadow-xs flex items-center gap-1.5"
              >
                <DownloadCloud className="w-3.5 h-3.5" /> Save Lecture PDF
              </button>
              {onNavigateTab && (
                <button
                  onClick={() => onNavigateTab('progress')}
                  className="px-3 py-2 text-xs font-semibold bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors border border-white/15 cursor-pointer shadow-xs flex items-center gap-1.5"
                  title="View your learning hours and syllabus mastery"
                >
                  <BarChart3 className="w-3.5 h-3.5 text-indigo-300" />
                  <span>Progress Report</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column (8 cols): Media Player, YouTube Embed, Compression Controls */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
            
            {/* Player Tab Switcher: Video vs PDF vs Audio */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 border-b border-slate-200">
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setActiveTab('video')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                    activeTab === 'video'
                      ? 'bg-white text-slate-900 shadow-xs border border-slate-200 font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Youtube className="w-3.5 h-3.5 text-red-600" />
                  <span>YouTube Stream (Full Video)</span>
                </button>

                <button
                  onClick={() => setActiveTab('pdf-transcript')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                    activeTab === 'pdf-transcript'
                      ? 'bg-white text-slate-900 shadow-xs border border-slate-200 font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Compressed PDF Notes (~{activeLecture.pdfNotesSize})</span>
                </button>

                <button
                  onClick={() => setActiveTab('audio-summary')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                    activeTab === 'audio-summary'
                      ? 'bg-white text-slate-900 shadow-xs border border-slate-200 font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Headphones className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Audio-Only (~{activeLecture.compressedAudioSize})</span>
                </button>
              </div>

              <a
                href={activeLecture.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-red-600 transition-colors"
                title="Open directly in YouTube app"
              >
                <span>YouTube</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* TAB 1: YOUTUBE VIDEO STREAM WITH EMBED */}
            {activeTab === 'video' && (
              <div className="space-y-4 p-4">
                <div className="relative w-full aspect-video bg-slate-950 rounded-xl overflow-hidden shadow-inner border border-slate-800">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${activeLecture.youtubeId}?rel=0&modestbranding=1`}
                    title={activeLecture.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>

                {/* Compression Alert Bar below player */}
                <div className="p-3.5 bg-amber-50/70 border border-amber-200/80 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="flex items-start gap-2 text-amber-900">
                    <Wifi className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">Streaming this video consumes ~{activeLecture.videoSizeEstimate}</span>
                      <p className="text-[11px] text-amber-700">
                        Facing low speeds or limited data? Use the one-click compression buttons below to download the lecture as PDF or audio.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleDownloadPdfNotes(activeLecture)}
                      className="px-3 py-1.5 bg-white hover:bg-slate-50 text-indigo-700 font-bold border border-indigo-200 rounded-lg transition-colors cursor-pointer shadow-xs flex items-center gap-1.5"
                    >
                      <FileText className="w-3.5 h-3.5" /> Convert to PDF
                    </button>
                    <button
                      onClick={() => handlePlayAudioSummary(activeLecture)}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg transition-colors cursor-pointer shadow-xs flex items-center gap-1.5"
                    >
                      <Headphones className="w-3.5 h-3.5" /> Audio Mode
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: COMPRESSED PDF / MARKDOWN LECTURE NOTES */}
            {activeTab === 'pdf-transcript' && (
              <div className="p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{activeLecture.title}</h3>
                    <p className="text-xs text-slate-500">
                      High-density revision handout · Only {activeLecture.pdfNotesSize} (Zero streaming required)
                    </p>
                  </div>

                  <button
                    onClick={() => handleDownloadPdfNotes(activeLecture)}
                    className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors cursor-pointer shadow-xs flex items-center gap-1.5 shrink-0"
                  >
                    <DownloadCloud className="w-4 h-4" /> Download PDF/MD Handout
                  </button>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 font-mono text-xs text-slate-800 whitespace-pre-wrap leading-relaxed max-h-[480px] overflow-y-auto">
                  {activeLecture.lectureSummaryNotes}
                </div>
              </div>
            )}

            {/* TAB 3: AUDIO-ONLY SYNTHESIS & PODCAST PLAYER */}
            {activeTab === 'audio-summary' && (
              <div className="p-6 space-y-6">
                <div className="bg-gradient-to-br from-emerald-950 to-slate-900 text-white rounded-xl p-6 border border-emerald-800/40 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                      <Headphones className="w-4 h-4" /> Client-Side Compressed Speech Player
                    </span>
                    <span className="text-xs font-mono text-emerald-300 bg-emerald-900/60 px-2 py-0.5 rounded border border-emerald-700">
                      Bandwidth: 0 KB (Synthesized in Browser)
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white">{activeLecture.title}</h3>
                    <p className="text-xs text-slate-300 mt-1">
                      Narration of key formulas, derivations, and exam concepts for screen-free listening on buses or walks.
                    </p>
                  </div>

                  {/* Playback Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handlePlayAudioSummary(activeLecture)}
                        className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer shadow-md flex items-center gap-2 ${
                          isPlayingAudio
                            ? 'bg-rose-600 hover:bg-rose-500 text-white'
                            : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold'
                        }`}
                      >
                        {isPlayingAudio ? (
                          <>
                            <Pause className="w-4 h-4" /> Pause Audio Lecture
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4 fill-slate-950" /> Play Audio Lecture
                          </>
                        )}
                      </button>

                      <button
                        onClick={handleStopAudio}
                        className="px-3 py-2 text-xs font-semibold bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors cursor-pointer border border-white/10"
                      >
                        Stop
                      </button>
                    </div>

                    {/* Speed Selector */}
                    <div className="flex items-center gap-2 text-xs text-slate-300">
                      <span className="font-medium">Speed:</span>
                      {[0.75, 1.0, 1.25, 1.5, 2.0].map((rate) => (
                        <button
                          key={rate}
                          onClick={() => handleRateChange(rate)}
                          className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold cursor-pointer transition-colors ${
                            speechRate === rate
                              ? 'bg-emerald-500 text-slate-950'
                              : 'bg-white/10 hover:bg-white/20 text-white'
                          }`}
                        >
                          {rate}x
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Dynamic caption/sentence display */}
                  {isPlayingAudio && (
                    <div className="p-3 bg-black/40 rounded-lg border border-emerald-500/20 text-xs text-emerald-200 flex items-center gap-2 animate-pulse">
                      <Volume2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="truncate">{currentSpeechSentence || 'Speaking lecture synthesis...'}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-slate-500">
                    Want an offline transcript text file?
                  </span>
                  <button
                    onClick={() => handleDownloadAudioScript(activeLecture)}
                    className="px-3.5 py-1.5 text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <DownloadCloud className="w-3.5 h-3.5" /> Download Audio Transcript (.txt)
                  </button>
                </div>
              </div>
            )}

            {/* Lecture Meta & Timestamps Footer */}
            <div className="px-6 py-4 bg-slate-50/70 border-t border-slate-200 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{activeLecture.title}</h3>
                  <p className="text-xs text-slate-500">
                    {activeLecture.instructor} · <span className="font-semibold">{activeLecture.institution}</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {onUpdateStudent && (
                    <button
                      onClick={() => handleToggleLectureCompletion(activeLecture.id)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer flex items-center gap-1.5 shadow-2xs ${
                        student.completedLectureIds?.includes(activeLecture.id)
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                      }`}
                      title="Log lecture in your Learning Progress Report"
                    >
                      <CheckCircle2 className={`w-3.5 h-3.5 ${
                        student.completedLectureIds?.includes(activeLecture.id)
                          ? 'text-emerald-600'
                          : 'text-slate-400'
                      }`} />
                      <span>{student.completedLectureIds?.includes(activeLecture.id) ? 'Studied ✓' : 'Mark as Studied'}</span>
                    </button>
                  )}

                  <div className="flex items-center gap-2 text-xs font-mono text-slate-600">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" /> {activeLecture.duration}
                    </span>
                    <span>·</span>
                    <span className="font-semibold text-indigo-600">{activeLecture.topic}</span>
                  </div>
                </div>
              </div>

              {/* Timestamp Chapters */}
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                  Lecture Chapters & Key Timestamps:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeLecture.keyTimestamps.map((t, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 shadow-xs"
                    >
                      <span className="font-mono font-bold text-indigo-600">{t.time}</span>
                      <span>{t.topic}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Right Column (4 cols): Course Syllabus Lecture Playlist & Instant Compressing Actions */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Search bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder={`Search ${student.courseName} lectures...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Playlist Card */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold uppercase text-slate-800 tracking-wider">
                  Course Lecture Modules
                </h4>
                <p className="text-[11px] text-slate-500">
                  {filteredLectures.length} video classes for {student.courseName}
                </p>
              </div>
              <span className="text-[10px] font-mono bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded font-semibold">
                Syllabus Matched
              </span>
            </div>

            <div className="divide-y divide-slate-100 max-h-[560px] overflow-y-auto">
              {filteredLectures.map((lec) => {
                const isSelected = activeLecture.id === lec.id;

                return (
                  <div
                    key={lec.id}
                    onClick={() => {
                      setActiveLecture(lec);
                      handleStopAudio();
                    }}
                    className={`p-3.5 transition-all cursor-pointer space-y-2.5 ${
                      isSelected
                        ? 'bg-indigo-50/60 border-l-4 border-indigo-600'
                        : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                          {lec.topic}
                        </span>
                        {student.completedLectureIds?.includes(lec.id) && (
                          <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded font-mono">
                            ✓ Studied
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">
                        {lec.duration}
                      </span>
                    </div>

                    <h5 className={`text-xs font-bold leading-snug ${isSelected ? 'text-indigo-950' : 'text-slate-900'}`}>
                      {lec.title}
                    </h5>

                    <p className="text-[11px] text-slate-500 leading-tight">
                      {lec.instructor} · {lec.institution}
                    </p>

                    {/* Bandwidth Savings Badge Bar */}
                    <div className="flex items-center justify-between pt-1 border-t border-slate-100 text-[10px] text-slate-500">
                      <span className="text-slate-400">Video: {lec.videoSizeEstimate.split(' ')[0]} MB</span>
                      <span className="text-emerald-700 font-bold">PDF: {lec.pdfNotesSize.split(' ')[0]} MB</span>
                      <span className="text-indigo-700 font-bold">Audio: {lec.compressedAudioSize.split(' ')[0]} MB</span>
                    </div>

                    {/* Quick Compression Action Buttons on Playlist item */}
                    <div className="grid grid-cols-2 gap-1.5 pt-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDownloadPdfNotes(lec);
                        }}
                        className="py-1 px-2 text-[10px] font-semibold bg-white hover:bg-slate-100 border border-slate-200 rounded text-indigo-700 transition-colors cursor-pointer flex items-center justify-center gap-1 shadow-2xs"
                        title="Download compressed lecture text & formulas"
                      >
                        <FileText className="w-3 h-3" />
                        <span>Save PDF Notes</span>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveLecture(lec);
                          setActiveTab('audio-summary');
                          handlePlayAudioSummary(lec);
                        }}
                        className="py-1 px-2 text-[10px] font-semibold bg-white hover:bg-slate-100 border border-slate-200 rounded text-emerald-700 transition-colors cursor-pointer flex items-center justify-center gap-1 shadow-2xs"
                        title="Play audio version"
                      >
                        <Headphones className="w-3 h-3" />
                        <span>Play Audio</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Offline Tip Box */}
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl space-y-1.5 text-xs text-emerald-900">
            <div className="font-bold flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>Studying with 2G/3G or Limited Data?</span>
            </div>
            <p className="text-[11px] text-emerald-800 leading-relaxed">
              Downloading the <strong>Compressed PDF Notes</strong> saves up to 99% of your mobile quota compared to watching 1080p YouTube videos, while retaining every key theorem, proof, and exam question.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
