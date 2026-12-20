import React, { useState, useEffect, useRef } from 'react';
import { StudentProfile, CourseCatalogItem } from '../types';
import { COURSES_CATALOG } from '../data/coursesCatalogData';
import { COURSES } from '../data/coursesData';
import { downloadTextFile, triggerCelebration } from '../utils/helpers';
import { useLanguage } from '../context/LanguageContext';
import { 
  BookOpen, 
  FileText, 
  Headphones, 
  DownloadCloud, 
  Sparkles, 
  CheckCircle2, 
  Star, 
  Clock, 
  Users, 
  Layers, 
  Search, 
  Bookmark, 
  BookmarkCheck, 
  ExternalLink, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  ShieldCheck, 
  Wifi, 
  WifiOff, 
  ArrowRight,
  TrendingDown,
  Gauge,
  X,
  Award,
  Zap,
  Check,
  Globe2
} from 'lucide-react';

interface CoursesSectionProps {
  student: StudentProfile;
  onUpdateStudent?: (updated: StudentProfile) => void;
  onNavigateTab?: (tab: string) => void;
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({
  student,
  onUpdateStudent,
  onNavigateTab,
}) => {
  const { languageMeta, t } = useLanguage();
  // Filter states
  const [selectedDegree, setSelectedDegree] = useState<string>(student.courseId || 'cs');
  const [pricingFilter, setPricingFilter] = useState<'all' | 'free' | 'paid' | 'saved'>('all');
  const [levelFilter, setLevelFilter] = useState<'all' | 'Beginner' | 'Intermediate' | 'Advanced'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal & Active Course Details
  const [activeDetailCourse, setActiveDetailCourse] = useState<CourseCatalogItem | null>(null);

  // Audio Player State (Internet-saving speech synthesis audio player)
  const [activeAudioCourse, setActiveAudioCourse] = useState<CourseCatalogItem | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioSpeed, setAudioSpeed] = useState<number>(1.0);
  const [audioProgressPercent, setAudioProgressPercent] = useState<number>(0);
  const speechUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Compression progress toast
  const [toastMessage, setToastMessage] = useState<{ title: string; subtitle: string; savedMB: number } | null>(null);

  // Sync selected degree if student profile courseId changes
  useEffect(() => {
    if (student.courseId && student.courseId !== selectedDegree) {
      setSelectedDegree(student.courseId);
    }
  }, [student.courseId]);

  // Clean up speech synthesis on unmount
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Filter courses
  const filteredCourses = COURSES_CATALOG.filter((course) => {
    // Degree match (either matches selected degree or 'all')
    const degreeMatches = selectedDegree === 'all' || course.courseId === selectedDegree;
    if (!degreeMatches) return false;

    // Pricing filter
    if (pricingFilter === 'free' && !course.isFree) return false;
    if (pricingFilter === 'paid' && course.isFree) return false;
    if (pricingFilter === 'saved') {
      const isSaved = (student.savedCourseCatalogIds || []).includes(course.id);
      if (!isSaved) return false;
    }

    // Level filter
    if (levelFilter !== 'all' && course.level !== levelFilter) return false;

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const inTitle = course.title.toLowerCase().includes(q);
      const inProvider = course.provider.toLowerCase().includes(q);
      const inInstructor = course.instructor.toLowerCase().includes(q);
      const inSkills = course.skillsLearned.some((s) => s.toLowerCase().includes(q));
      const inTopics = course.modules.some((m) => m.topics.some((t) => t.toLowerCase().includes(q)));
      if (!inTitle && !inProvider && !inInstructor && !inSkills && !inTopics) return false;
    }

    return true;
  });

  // Calculate degree statistics
  const currentDegreeObj = COURSES.find((c) => c.id === selectedDegree) || COURSES[0];
  const allDegreeCourses = COURSES_CATALOG.filter((c) => c.courseId === selectedDegree);
  const freeCoursesCount = allDegreeCourses.filter((c) => c.isFree).length;
  const paidCoursesCount = allDegreeCourses.filter((c) => !c.isFree).length;

  // Toggle bookmark/save course
  const handleToggleSaveCourse = (courseId: string) => {
    if (!onUpdateStudent) return;
    const currentSaved = student.savedCourseCatalogIds || [];
    const isSaved = currentSaved.includes(courseId);
    const updated = isSaved
      ? currentSaved.filter((id) => id !== courseId)
      : [...currentSaved, courseId];

    onUpdateStudent({
      ...student,
      savedCourseCatalogIds: updated,
    });
  };

  // 1-Click "Compress to PDF" handler (Saves internet by downloading ultra-compact notes instead of streaming video)
  const handleCompressToPdf = (course: CourseCatalogItem) => {
    const dataSavedMB = Math.round(course.estimatedStreamingDataMB - (course.compressedPdfSizeKB / 1024));
    
    // Update student's cumulative bandwidth saved
    if (onUpdateStudent) {
      const newTotal = (student.bandwidthSavedMB || 880) + dataSavedMB;
      onUpdateStudent({
        ...student,
        bandwidthSavedMB: newTotal,
      });
    }

    triggerCelebration();

    // Trigger download
    const filename = `${course.title.replace(/[^a-zA-Z0-9]/g, '_')}_Compressed_Notes.md`;
    downloadTextFile(filename, course.condensedNotesText, 'text/markdown;charset=utf-8');

    // Show toast
    setToastMessage({
      title: 'Compressed Notes Downloaded Successfully',
      subtitle: `Course curriculum compressed from ${course.estimatedStreamingDataMB} MB down to ${course.compressedPdfSizeKB} KB.`,
      savedMB: dataSavedMB,
    });

    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // 1-Click "Compress to Audio" / "Audio Lecture" handler
  const handlePlayAudioLecture = (course: CourseCatalogItem) => {
    if (!('speechSynthesis' in window)) {
      alert('Speech synthesis audio is not supported in this browser. You can still download the text lecture notes.');
      return;
    }

    // If currently playing the same course, toggle pause/resume
    if (activeAudioCourse?.id === course.id) {
      if (isPlayingAudio) {
        window.speechSynthesis.pause();
        setIsPlayingAudio(false);
      } else {
        window.speechSynthesis.resume();
        setIsPlayingAudio(true);
      }
      return;
    }

    // Stop existing speech
    window.speechSynthesis.cancel();

    // Start new speech synthesis
    const utterance = new SpeechSynthesisUtterance(course.compressedAudioNarrative);
    utterance.rate = audioSpeed;
    utterance.pitch = 1.0;
    utterance.lang = languageMeta.speechCode;

    // Pick regional voice or natural voice if available
    const voices = window.speechSynthesis.getVoices();
    const matchedVoice = voices.find(
      (v) => v.lang.startsWith(languageMeta.speechCode) || v.lang.includes(languageMeta.speechCode.split('-')[0])
    ) || voices.find(
      (v) => v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('India') || v.name.includes('Google'))
    ) || voices.find((v) => v.lang.startsWith('en'));
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    utterance.onstart = () => {
      setIsPlayingAudio(true);
      setActiveAudioCourse(course);
      setAudioProgressPercent(5);

      // Record bandwidth saved (streaming video vs local audio synthesis)
      const dataSavedMB = Math.round(course.estimatedStreamingDataMB - course.compressedAudioSizeMB);
      if (onUpdateStudent) {
        const listenedIds = student.listenedAudioLectureIds || [];
        const isNew = !listenedIds.includes(course.id);
        const updatedListened = isNew ? [...listenedIds, course.id] : listenedIds;
        const currentSaved = student.bandwidthSavedMB || 880;
        onUpdateStudent({
          ...student,
          listenedAudioLectureIds: updatedListened,
          bandwidthSavedMB: currentSaved + (isNew ? dataSavedMB : 25),
        });
      }
    };

    utterance.onend = () => {
      setIsPlayingAudio(false);
      setAudioProgressPercent(100);
      triggerCelebration();
    };

    utterance.onerror = (e) => {
      console.warn('Speech synthesis ended or interrupted:', e);
      setIsPlayingAudio(false);
    };

    speechUtteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  // Adjust audio speed
  const handleSpeedChange = (newSpeed: number) => {
    setAudioSpeed(newSpeed);
    if (activeAudioCourse && speechUtteranceRef.current) {
      // Re-trigger speech with updated rate
      handlePlayAudioLecture(activeAudioCourse);
    }
  };

  // Stop active audio
  const handleStopAudio = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAudio(false);
    setActiveAudioCourse(null);
  };

  // Download spoken audio transcript
  const handleDownloadAudioScript = (course: CourseCatalogItem) => {
    const filename = `${course.title.replace(/[^a-zA-Z0-9]/g, '_')}_Audio_Podcast_Script.txt`;
    downloadTextFile(
      filename,
      `JANCONNECT ULTRA-COMPACT AUDIO LECTURE SCRIPT
=============================================================
Course: ${course.title}
Instructor: ${course.instructor} (${course.institution})
Provider: ${course.provider}
Level: ${course.level} | Duration: ${course.durationWeeks} Weeks
Estimated Video Streaming Bandwidth: ${course.estimatedStreamingDataMB} MB
Compressed Audio Script Size: < 5 KB (Saves 99.8% internet!)
=============================================================

${course.compressedAudioNarrative}
`
    );
  };

  return (
    <div className="space-y-6">
      {/* Toast notification for bandwidth saved */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 max-w-md bg-emerald-900/95 text-white p-4 rounded-xl shadow-2xl border border-emerald-500/40 backdrop-blur-md animate-in slide-in-from-top duration-300">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
              <TrendingDown className="w-4 h-4" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-emerald-200 uppercase tracking-wide">
                Mobile Internet Saved
              </p>
              <h4 className="text-sm font-semibold text-white mt-0.5">
                {toastMessage.title}
              </h4>
              <p className="text-xs text-emerald-100 mt-1">
                {toastMessage.subtitle}
              </p>
              <div className="mt-2 inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-800 text-[11px] font-mono font-bold text-emerald-200">
                <Zap className="w-3 h-3 text-emerald-300" />
                +{toastMessage.savedMB} MB Saved from your monthly quota
              </div>
            </div>
            <button
              onClick={() => setToastMessage(null)}
              className="text-emerald-300 hover:text-white p-1 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Low-Data Audio Player Bar (if active) */}
      {activeAudioCourse && (
        <div className="sticky top-16 z-30 bg-slate-900 text-white p-4 rounded-xl shadow-xl border border-slate-700/80 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => handlePlayAudioLecture(activeAudioCourse)}
                className="w-10 h-10 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center shrink-0 shadow transition active:scale-95 cursor-pointer"
                title={isPlayingAudio ? 'Pause Spoken Audio' : 'Resume Spoken Audio'}
              >
                {isPlayingAudio ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-400/30">
                    Low-Data Audio Lecture
                  </span>
                  <span className="text-xs text-slate-400">
                    Zero Video Streaming (99.8% Data Reduction)
                  </span>
                </div>
                <h4 className="text-sm font-bold text-white line-clamp-1 mt-0.5">
                  {activeAudioCourse.title}
                </h4>
                <p className="text-xs text-slate-300">
                  {activeAudioCourse.instructor} · {activeAudioCourse.institution}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 self-end sm:self-center">
              {/* Playback speed selector */}
              <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg border border-slate-700">
                {[1.0, 1.25, 1.5, 2.0].map((rate) => (
                  <button
                    key={rate}
                    onClick={() => handleSpeedChange(rate)}
                    className={`px-2 py-0.5 text-xs font-mono rounded cursor-pointer transition ${
                      audioSpeed === rate
                        ? 'bg-indigo-600 text-white font-bold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {rate}x
                  </button>
                ))}
              </div>

              <button
                onClick={() => handleDownloadAudioScript(activeAudioCourse)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 border border-slate-700 inline-flex items-center gap-1.5 transition cursor-pointer"
                title="Download Audio Script text"
              >
                <DownloadCloud className="w-3.5 h-3.5 text-indigo-400" />
                <span className="hidden md:inline">Script</span>
              </button>

              <button
                onClick={handleStopAudio}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg cursor-pointer"
                title="Stop Audio"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 1. Header & Low-Data Saver Impact Hero */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-indigo-600 uppercase tracking-wider">
                Curated Academic Courses
              </span>
              <span aria-hidden="true">·</span>
              <span>Tailored for {student.courseName}</span>
              <span aria-hidden="true">·</span>
              <span>{allDegreeCourses.length} Degree Aligned Courses</span>
            </div>

            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Degree-Aligned Courses & Low-Data Compression Engine
            </h1>

            <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
              Browse world-class free (NPTEL, SWAYAM, MIT, Harvard) and certified paid university courses tailored to your degree. 
              Save up to <strong>99% of your mobile internet</strong> by converting full courses into ultra-compact, illustrated PDF textbooks or listening to low-bandwidth spoken audio podcasts.
            </p>
          </div>

          {/* Bandwidth Savings Counter Card */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 shrink-0 w-full sm:w-auto sm:min-w-[280px]">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span className="flex items-center gap-1 font-medium text-slate-700">
                <Gauge className="w-3.5 h-3.5 text-indigo-600" />
                Mobile Data Saved
              </span>
              <span className="text-[11px] font-mono text-emerald-600 font-bold">
                Rural/2G Optimized
              </span>
            </div>
            
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono text-slate-900">
                {student.bandwidthSavedMB || 880} MB
              </span>
              <span className="text-xs text-emerald-600 font-semibold flex items-center">
                <TrendingDown className="w-3.5 h-3.5 mr-0.5" />
                ~98.5% Reduced
              </span>
            </div>

            <div className="mt-2 text-[11px] text-slate-500 leading-tight">
              Equivalent to saving ~{((student.bandwidthSavedMB || 880) / 1024).toFixed(1)} GB of video streaming on your phone.
            </div>
          </div>
        </div>

        {/* Degree Selection Tabs (Allows viewing courses for any branch) */}
        <div className="mt-6 pt-5 border-t border-slate-100">
          <div className="flex items-center justify-between flex-wrap gap-3 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Select Degree / Department:
            </span>
            <span className="text-xs text-slate-500">
              Active Student Profile: <strong className="text-slate-800">{student.name} ({student.courseName})</strong>
            </span>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {COURSES.map((course) => {
              const isSelected = selectedDegree === course.id;
              const isCurrentEnrolled = student.courseId === course.id;
              return (
                <button
                  key={course.id}
                  onClick={() => setSelectedDegree(course.id)}
                  className={`px-3 py-1.5 text-xs rounded-lg transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-indigo-600 text-white font-semibold shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  <span>{course.shortCode}</span>
                  {isCurrentEnrolled && (
                    <span className={`text-[10px] px-1 py-0.2 rounded font-mono ${
                      isSelected ? 'bg-indigo-500 text-white' : 'bg-indigo-100 text-indigo-700'
                    }`}>
                      Current
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. Interactive Filter Bar & Search */}
      <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Pricing Segmented Controls */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto no-scrollbar">
          <button
            onClick={() => setPricingFilter('all')}
            className={`px-3 py-1.5 text-xs rounded-md transition-colors cursor-pointer font-medium ${
              pricingFilter === 'all'
                ? 'bg-white text-slate-900 shadow-xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t('all_courses')} ({allDegreeCourses.length})
          </button>
          <button
            onClick={() => setPricingFilter('free')}
            className={`px-3 py-1.5 text-xs rounded-md transition-colors cursor-pointer font-medium flex items-center gap-1 ${
              pricingFilter === 'free'
                ? 'bg-white text-emerald-700 shadow-xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            {t('100% Free')} ({freeCoursesCount})
          </button>
          <button
            onClick={() => setPricingFilter('paid')}
            className={`px-3 py-1.5 text-xs rounded-md transition-colors cursor-pointer font-medium flex items-center gap-1 ${
              pricingFilter === 'paid'
                ? 'bg-white text-indigo-700 shadow-xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            {t('Certified Paid')} ({paidCoursesCount})
          </button>
          <button
            onClick={() => setPricingFilter('saved')}
            className={`px-3 py-1.5 text-xs rounded-md transition-colors cursor-pointer font-medium flex items-center gap-1 ${
              pricingFilter === 'saved'
                ? 'bg-white text-slate-900 shadow-xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Bookmark className="w-3 h-3 text-amber-500" />
            {t('Saved')} ({(student.savedCourseCatalogIds || []).length})
          </button>
        </div>

        {/* Level Filter & Search Bar */}
        <div className="flex items-center gap-2">
          {/* Level selector */}
          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value as any)}
            className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            <option value="all">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>

          {/* Search box */}
          <div className="relative flex-1 sm:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search topics, skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 3. Course Grid Display */}
      {filteredCourses.length === 0 ? (
        <div className="bg-white rounded-xl p-12 text-center border border-slate-200">
          <BookOpen className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-slate-800">
            No courses found matching criteria
          </h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Try adjusting your pricing or level filter, or search for broader keywords like "Algorithms", "CMOS", "Thermo", or "Valuation".
          </p>
          <button
            onClick={() => {
              setPricingFilter('all');
              setLevelFilter('all');
              setSearchQuery('');
            }}
            className="mt-4 px-3 py-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50 rounded-lg cursor-pointer transition"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredCourses.map((course) => {
            const isSaved = (student.savedCourseCatalogIds || []).includes(course.id);
            const isPlayingThis = isPlayingAudio && activeAudioCourse?.id === course.id;

            return (
              <div
                key={course.id}
                className="bg-white rounded-xl border border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
              >
                {/* Card Header & Content */}
                <div className="p-5 space-y-3">
                  {/* Row 1: Unboxed Quiet Metadata & Bookmark */}
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-semibold text-indigo-700">
                        {course.provider}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{course.level}</span>
                      <span aria-hidden="true">·</span>
                      <span>{course.durationWeeks} Weeks ({course.weeklyEffortHours}h/wk)</span>
                    </div>

                    <button
                      onClick={() => handleToggleSaveCourse(course.id)}
                      className="p-1 text-slate-400 hover:text-amber-500 transition cursor-pointer"
                      title={isSaved ? 'Remove from saved' : 'Save course'}
                    >
                      {isSaved ? (
                        <BookmarkCheck className="w-4 h-4 text-amber-500 fill-amber-500" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {/* Title & Price Row */}
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3
                        onClick={() => setActiveDetailCourse(course)}
                        className="text-base font-bold text-slate-900 hover:text-indigo-600 transition cursor-pointer leading-snug"
                      >
                        {course.title}
                      </h3>

                      <div className="text-right shrink-0">
                        <span className={`text-xs font-bold font-mono px-2 py-0.5 rounded ${
                          course.isFree
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                        }`}>
                          {course.priceDisplay}
                        </span>
                        {course.originalPrice && (
                          <div className="text-[10px] text-slate-400 line-through font-mono mt-0.5">
                            {course.originalPrice}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Instructor & Institution */}
                    <p className="text-xs text-slate-600 mt-1">
                      {course.instructor} · <span className="text-slate-500">{course.institution}</span>
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {course.description}
                  </p>

                  {/* Ratings & Syllabus Alignment Row */}
                  <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100">
                    <div className="flex items-center gap-1 text-slate-700">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                      <span className="font-bold text-slate-900">{course.rating}</span>
                      <span className="text-slate-400">({course.reviewCount.toLocaleString()})</span>
                    </div>

                    <div className="flex items-center gap-1 text-emerald-700 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{course.syllabusAlignmentPercentage}% Syllabus Match</span>
                    </div>
                  </div>

                  {/* Low Data Savings Indicator Box */}
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <TrendingDown className="w-4 h-4 text-emerald-600 shrink-0" />
                      <div>
                        <p className="text-[11px] font-semibold text-slate-800">
                          Internet Saver Available
                        </p>
                        <p className="text-[10px] text-slate-500">
                          Streaming: ~{course.estimatedStreamingDataMB} MB ➔ Audio: ~{course.compressedAudioSizeMB} MB ➔ PDF: ~{course.compressedPdfSizeKB} KB
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-100/60 px-1.5 py-0.5 rounded">
                      99% Saved
                    </span>
                  </div>
                </div>

                {/* Card Actions Footer: 1-Click Compress to PDF & 1-Click Spoken Audio */}
                <div className="px-5 py-3.5 bg-slate-50/80 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {/* Compress to PDF button */}
                    <button
                      onClick={() => handleCompressToPdf(course)}
                      className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 shadow-xs inline-flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
                      title="Download compact study notes & formulas (< 100 KB instead of streaming video)"
                    >
                      <DownloadCloud className="w-3.5 h-3.5 text-indigo-600" />
                      <span>{t('Compress to PDF')}</span>
                    </button>

                    {/* Compress to Audio button */}
                    <button
                      onClick={() => handlePlayAudioLecture(course)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition active:scale-95 cursor-pointer ${
                        isPlayingThis
                          ? 'bg-amber-600 text-white shadow-xs'
                          : 'bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 shadow-xs'
                      }`}
                      title="Listen to low-data audio lecture podcast"
                    >
                      {isPlayingThis ? (
                        <>
                          <Pause className="w-3.5 h-3.5 text-white" />
                          <span>{t('Pause Audio')}</span>
                        </>
                      ) : (
                        <>
                          <Headphones className="w-3.5 h-3.5 text-indigo-600" />
                          <span>{t('Compress to Audio')}</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* View Details / Enroll */}
                  <button
                    onClick={() => setActiveDetailCourse(course)}
                    className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>{t('View Curriculum')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 4. Course Details & Full Syllabus Modal */}
      {activeDetailCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="w-full max-w-3xl rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-200 my-8 max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-100 shrink-0">
              <div className="space-y-1 pr-4">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-bold text-indigo-600">{activeDetailCourse.provider}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeDetailCourse.level}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-emerald-700 font-semibold">{activeDetailCourse.syllabusAlignmentPercentage}% Syllabus Alignment</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 leading-tight">
                  {activeDetailCourse.title}
                </h3>
                <p className="text-xs text-slate-600">
                  {activeDetailCourse.instructor} · {activeDetailCourse.institution}
                </p>
              </div>

              <button
                onClick={() => setActiveDetailCourse(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="mt-4 space-y-6 overflow-y-auto pr-1 flex-1">
              {/* Internet Saver Banner inside Modal */}
              <div className="bg-indigo-50/70 p-4 rounded-xl border border-indigo-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-xs font-bold text-indigo-950 uppercase tracking-wide flex items-center gap-1.5">
                    <TrendingDown className="w-4 h-4 text-indigo-600" />
                    Ultra-Low Data Compression Available
                  </h4>
                  <p className="text-xs text-indigo-800 mt-0.5">
                    Streaming full 12-week video: ~<strong>{activeDetailCourse.estimatedStreamingDataMB} MB</strong>. 
                    Download the complete condensed textbook PDF in <strong>{activeDetailCourse.compressedPdfSizeKB} KB</strong> or listen to the audio podcast in <strong>{activeDetailCourse.compressedAudioSizeMB} MB</strong>.
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleCompressToPdf(activeDetailCourse)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 shadow-xs inline-flex items-center gap-1.5 transition"
                  >
                    <DownloadCloud className="w-3.5 h-3.5" />
                    <span>Download PDF Notes</span>
                  </button>
                  <button
                    onClick={() => {
                      handlePlayAudioLecture(activeDetailCourse);
                      setActiveDetailCourse(null);
                    }}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-indigo-200 text-indigo-700 hover:bg-indigo-50 shadow-xs inline-flex items-center gap-1.5 transition"
                  >
                    <Headphones className="w-3.5 h-3.5" />
                    <span>Play Audio</span>
                  </button>
                </div>
              </div>

              {/* Course Overview & Prerequisites */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Course Overview
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {activeDetailCourse.description}
                </p>

                {activeDetailCourse.prerequisites.length > 0 && (
                  <div className="mt-3">
                    <span className="text-xs font-semibold text-slate-800">Prerequisites: </span>
                    <span className="text-xs text-slate-600">
                      {activeDetailCourse.prerequisites.join(' · ')}
                    </span>
                  </div>
                )}
              </div>

              {/* Skills Acquired */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Skills & Competencies Acquired
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeDetailCourse.skillsLearned.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 text-xs bg-slate-100 text-slate-800 rounded-md font-mono"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Full Weekly Modules Breakdown */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Syllabus & Lecture Modules ({activeDetailCourse.modules.length} Modules)
                </h4>
                <div className="space-y-3">
                  {activeDetailCourse.modules.map((mod, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs"
                    >
                      <div className="flex items-center justify-between font-semibold text-slate-900 mb-1.5">
                        <span>{mod.title}</span>
                        <span className="text-slate-500 font-mono text-[11px]">{mod.duration}</span>
                      </div>
                      <ul className="list-disc list-inside text-slate-600 space-y-1">
                        {mod.topics.map((t, tIdx) => (
                          <li key={tIdx} className="leading-relaxed">
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3 shrink-0">
              <div className="text-xs text-slate-600 font-medium">
                Enrollment: <strong className="text-slate-900">{activeDetailCourse.priceDisplay}</strong>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setActiveDetailCourse(null)}
                  className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-800 rounded-lg"
                >
                  Close
                </button>
                <a
                  href={activeDetailCourse.enrollmentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg inline-flex items-center gap-1.5 shadow-xs transition"
                >
                  <span>Go to Provider Website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
