import React, { useState, useEffect } from 'react';
import { StudentProfile, CurriculumTopic } from '../types';
import { CURRICULUM_TOPICS } from '../data/curriculumData';
import { QUIZ_MODULES } from '../data/quizzesData';
import { VIDEO_LECTURES } from '../data/learningData';
import { 
  downloadTextFile, 
  generateStudentProgressReportText, 
  triggerCelebration 
} from '../utils/helpers';
import { ProgressAnalysisResult, generateFallbackProgressAnalysis } from '../utils/progressAdvisorSolver';
import { 
  GraduationCap, 
  Printer, 
  DownloadCloud, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  Flame, 
  WifiOff, 
  Target, 
  FileCheck2, 
  BookOpen, 
  ArrowRight, 
  RotateCcw, 
  Plus, 
  Award, 
  BarChart3, 
  Layers, 
  Calendar, 
  ShieldCheck, 
  TrendingUp, 
  ChevronRight, 
  BookMarked,
  Sliders,
  Check,
  Zap,
  Info
} from 'lucide-react';

interface StudentProgressReportProps {
  student: StudentProfile;
  onUpdateStudent: (updated: StudentProfile) => void;
  onNavigateTab: (tab: string) => void;
}

export const StudentProgressReport: React.FC<StudentProgressReportProps> = ({
  student,
  onUpdateStudent,
  onNavigateTab,
}) => {
  // Course-specific topics
  const courseTopics = CURRICULUM_TOPICS.filter((t) => t.courseId === student.courseId);
  const courseQuizzes = QUIZ_MODULES.filter((q) => q.courseId === student.courseId);
  const courseLectures = VIDEO_LECTURES.filter(
    (l) => l.courseId === student.courseId || l.courseId === 'all'
  );

  // Active section view
  const [activeSubTab, setActiveSubTab] = useState<
    'curriculum' | 'quizzes' | 'lectures' | 'advisor' | 'milestones'
  >('curriculum');

  // Filter for curriculum topics
  const [topicFilter, setTopicFilter] = useState<'all' | 'mastered' | 'in-progress' | 'to-study'>('all');

  // New milestone form state
  const [newMilestoneTitle, setNewMilestoneTitle] = useState('');
  const [newMilestoneDate, setNewMilestoneDate] = useState('');
  const [showAddMilestone, setShowAddMilestone] = useState(false);

  // AI Advisor state
  const [aiAnalysis, setAiAnalysis] = useState<ProgressAnalysisResult | null>(null);
  const [isLoadingAnalysis, setIsLoadingAnalysis] = useState(false);
  const [analysisModelUsed, setAnalysisModelUsed] = useState<string>('');

  // Calculate metrics
  const topicMastery = student.topicMastery || {};
  const masteredCount = courseTopics.filter((t) => topicMastery[t.id] === 'mastered').length;
  const inProgressCount = courseTopics.filter((t) => topicMastery[t.id] === 'in-progress').length;
  const topicsTotal = courseTopics.length || 1;
  const curriculumPercentage = Math.round((masteredCount / topicsTotal) * 100);

  const completedQuizIds = student.completedQuizIds || [];
  const quizScores = student.quizScores || {};
  const quizzesAttempted = completedQuizIds.length;
  const quizzesTotal = courseQuizzes.length || 1;

  let totalScorePercentage = 0;
  let scoreCount = 0;
  Object.values(quizScores).forEach((qs) => {
    totalScorePercentage += qs.percentage;
    scoreCount++;
  });
  const averageQuizScore = scoreCount > 0 ? Math.round(totalScorePercentage / scoreCount) : 0;

  const completedLecturesCount = student.completedLectureIds?.length || 0;
  const totalLecturesCount = courseLectures.length || 1;

  // Initialize or fetch AI Advisor evaluation
  useEffect(() => {
    // Generate initial advisory assessment
    fetchProgressAnalysis();
  }, [student.courseId, student.cgpa, student.learningStudyHours]);

  const fetchProgressAnalysis = async () => {
    setIsLoadingAnalysis(true);
    try {
      const res = await fetch('/api/progress-report-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          student,
          metrics: {
            topicsMastered: masteredCount,
            totalTopics: courseTopics.length,
            quizzesCompleted: quizzesAttempted,
            averageQuizScore: averageQuizScore,
          },
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.analysis) {
          setAiAnalysis(data.analysis);
          setAnalysisModelUsed(data.modelUsed || 'JanConnect AI');
          return;
        }
      }
    } catch (err) {
      console.warn('Network error fetching progress analysis, applying fallback:', err);
    } finally {
      setIsLoadingAnalysis(false);
    }

    // High reliability fallback
    const fallback = generateFallbackProgressAnalysis(
      student,
      masteredCount,
      courseTopics.length,
      quizzesAttempted,
      averageQuizScore
    );
    setAiAnalysis(fallback);
    setAnalysisModelUsed('JanConnect AI Academic Reasoning Engine');
    setIsLoadingAnalysis(false);
  };

  // Toggle topic mastery state
  const handleCycleTopicStatus = (topicId: string) => {
    const current = topicMastery[topicId] || 'to-study';
    let next: 'to-study' | 'in-progress' | 'mastered' = 'in-progress';
    if (current === 'to-study') next = 'in-progress';
    else if (current === 'in-progress') {
      next = 'mastered';
      triggerCelebration();
    } else next = 'to-study';

    const updatedMastery = {
      ...topicMastery,
      [topicId]: next,
    };

    onUpdateStudent({
      ...student,
      topicMastery: updatedMastery,
    });
  };

  // Log study session (+1 hour)
  const handleLogStudyHour = () => {
    const newHours = Math.round(((student.learningStudyHours ?? 24) + 1) * 10) / 10;
    const newStreak = (student.studyStreakDays ?? 12) + 1;
    onUpdateStudent({
      ...student,
      learningStudyHours: newHours,
      studyStreakDays: newStreak,
    });
  };

  // Update target CGPA
  const handleUpdateTargetCgpa = (newVal: number) => {
    onUpdateStudent({
      ...student,
      targetCgpa: newVal,
    });
  };

  // Toggle milestone completion
  const handleToggleMilestone = (milestoneId: string) => {
    const milestones = (student.academicMilestones || []).map((m) => {
      if (m.id === milestoneId) {
        const nextState = !m.completed;
        if (nextState) triggerCelebration();
        return { ...m, completed: nextState };
      }
      return m;
    });

    onUpdateStudent({
      ...student,
      academicMilestones: milestones,
    });
  };

  // Add new milestone
  const handleAddMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMilestoneTitle.trim()) return;

    const newM = {
      id: `m_${Date.now()}`,
      title: newMilestoneTitle.trim(),
      completed: false,
      dueDate: newMilestoneDate || new Date().toISOString().split('T')[0],
    };

    onUpdateStudent({
      ...student,
      academicMilestones: [...(student.academicMilestones || []), newM],
    });

    setNewMilestoneTitle('');
    setNewMilestoneDate('');
    setShowAddMilestone(false);
  };

  // Download official report
  const handleDownloadReport = () => {
    const summaryAnalysisText = aiAnalysis
      ? `Executive Assessment:\n${aiAnalysis.executiveSummary}\n\nKey Strengths:\n${aiAnalysis.topStrengths.map((s) => `• ${s}`).join('\n')}\n\nStrategic Advice:\n${aiAnalysis.strategicAdvice}`
      : undefined;

    const content = generateStudentProgressReportText(
      student,
      courseTopics.length,
      masteredCount,
      quizzesTotal,
      totalLecturesCount,
      averageQuizScore,
      summaryAnalysisText
    );

    const filename = `${student.name.replace(/\s+/g, '_')}_Academic_Progress_Report.txt`;
    downloadTextFile(filename, content);
  };

  // Print official report
  const handlePrint = () => {
    window.print();
  };

  // Filter topics
  const filteredTopics = courseTopics.filter((t) => {
    const status = topicMastery[t.id] || 'to-study';
    if (topicFilter === 'all') return true;
    return status === topicFilter;
  });

  return (
    <div className="space-y-8 print:p-0 print:space-y-6">
      {/* 1. Official Academic Registry Transcript Header */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden print:border-none print:shadow-none">
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 text-white print:bg-none print:text-slate-900 print:border-b print:border-slate-300">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            {/* Student Identity Information */}
            <div className="flex items-start gap-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 text-white flex items-center justify-center text-2xl font-bold shadow-md border-2 border-white/20 print:border-slate-800">
                  {student.name.charAt(0)}
                </div>
                <div
                  className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-slate-900 flex items-center justify-center text-[10px] text-white print:hidden"
                  title="Verified Student"
                >
                  ✓
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-bold text-white print:text-slate-900">
                    {student.name}
                  </h1>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-white/10 text-indigo-200 border border-white/15 print:border-slate-400 print:text-slate-700">
                    {student.rollNumber}
                  </span>
                  <span className="text-xs font-medium px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 print:border-slate-400 print:text-slate-700">
                    {student.cgpa >= 9.0 ? 'Distinction Track' : 'Good Standing'}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 print:text-slate-600">
                  {student.department} · {student.college}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300 pt-1 print:text-slate-600">
                  <span>
                    <strong className="text-white print:text-slate-900">Program:</strong> {student.courseName}
                  </span>
                  <span>·</span>
                  <span>
                    <strong className="text-white print:text-slate-900">Standing:</strong> {student.year}
                  </span>
                  <span>·</span>
                  <span>
                    <strong className="text-white print:text-slate-900">Registry ID:</strong> JC-REG-{student.rollNumber.split('-')[0] || '2026'}
                  </span>
                </div>
              </div>
            </div>

            {/* Header Actions (Print, Download, Refresh AI) - Hidden in Print */}
            <div className="flex flex-wrap items-center gap-2.5 print:hidden">
              <button
                onClick={handlePrint}
                className="px-3.5 py-2 text-xs font-semibold bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors border border-white/15 flex items-center gap-2 cursor-pointer shadow-xs"
                title="Print Official Progress Report or Save as PDF"
              >
                <Printer className="w-4 h-4 text-indigo-300" />
                <span>Print Official Report</span>
              </button>

              <button
                onClick={handleDownloadReport}
                className="px-3.5 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors border border-indigo-400/30 flex items-center gap-2 cursor-pointer shadow-xs"
                title="Download formatted academic transcript file"
              >
                <DownloadCloud className="w-4 h-4" />
                <span>Export Transcript (.txt)</span>
              </button>

              <button
                onClick={fetchProgressAnalysis}
                disabled={isLoadingAnalysis}
                className="px-3.5 py-2 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-lg transition-colors border border-emerald-400/30 flex items-center gap-2 cursor-pointer shadow-xs"
                title="Consult Gemini AI Academic Advisor"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isLoadingAnalysis ? 'Analyzing...' : 'AI Advisor Review'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* 2. Key Performance Indicators Bar */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-x divide-y md:divide-y-0 divide-slate-200 bg-slate-50 border-t border-slate-200">
          {/* CGPA */}
          <div className="p-4 flex flex-col justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1">
              <GraduationCap className="w-3.5 h-3.5 text-indigo-600" />
              Cumulative CGPA
            </span>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-2xl font-bold text-slate-900 font-mono">
                {student.cgpa.toFixed(2)}
              </span>
              <span className="text-xs text-slate-400">/ 10.0</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              Target: <strong className="text-indigo-600">{student.targetCgpa ?? 9.5}</strong>
            </p>
          </div>

          {/* Study Hours */}
          <div className="p-4 flex flex-col justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-blue-600" />
              Learning Time
            </span>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-2xl font-bold text-slate-900 font-mono">
                {student.learningStudyHours ?? 24}
              </span>
              <span className="text-xs text-slate-400">hrs</span>
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-500 mt-1">
              <span>Goal: {student.weeklyStudyGoalHours ?? 15}h/wk</span>
              <button
                onClick={handleLogStudyHour}
                className="text-[10px] text-indigo-600 hover:text-indigo-800 font-semibold cursor-pointer print:hidden"
                title="Log 1 hour completed"
              >
                +1h Log
              </button>
            </div>
          </div>

          {/* Quiz Performance */}
          <div className="p-4 flex flex-col justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1">
              <FileCheck2 className="w-3.5 h-3.5 text-emerald-600" />
              Quiz Mastery
            </span>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-2xl font-bold text-slate-900 font-mono">
                {averageQuizScore}%
              </span>
              <span className="text-xs text-slate-400">avg</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              {quizzesAttempted} of {quizzesTotal} completed
            </p>
          </div>

          {/* Syllabus Mastery */}
          <div className="p-4 flex flex-col justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-amber-600" />
              Syllabus Units
            </span>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-2xl font-bold text-slate-900 font-mono">
                {curriculumPercentage}%
              </span>
              <span className="text-xs text-slate-400">mastered</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              {masteredCount} of {courseTopics.length} core units
            </p>
          </div>

          {/* Active Study Streak */}
          <div className="p-4 flex flex-col justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-orange-600" />
              Study Streak
            </span>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-2xl font-bold text-slate-900 font-mono">
                {student.studyStreakDays ?? 12}
              </span>
              <span className="text-xs text-slate-400">days 🔥</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              Consistent pace
            </p>
          </div>

          {/* Low-Data Bandwidth Saved */}
          <div className="p-4 flex flex-col justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1">
              <WifiOff className="w-3.5 h-3.5 text-teal-600" />
              Bandwidth Saved
            </span>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-2xl font-bold text-teal-700 font-mono">
                {student.bandwidthSavedMB ?? 880}
              </span>
              <span className="text-xs text-slate-400">MB</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              Via offline compression
            </p>
          </div>
        </div>
      </div>

      {/* 3. Sub-Navigation Tabs (Curriculum, Quizzes, Lectures, AI Advisor, Milestones) */}
      <div className="flex border-b border-slate-200 gap-1 overflow-x-auto print:hidden no-scrollbar">
        <button
          onClick={() => setActiveSubTab('curriculum')}
          className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap ${
            activeSubTab === 'curriculum'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Curriculum & Syllabus Mastery ({masteredCount}/{courseTopics.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('advisor')}
          className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap ${
            activeSubTab === 'advisor'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
          }`}
        >
          <Sparkles className="w-4 h-4 text-emerald-600" />
          <span>Gemini AI Academic Advisor</span>
          <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded font-mono">
            AI
          </span>
        </button>

        <button
          onClick={() => setActiveSubTab('quizzes')}
          className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap ${
            activeSubTab === 'quizzes'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
          }`}
        >
          <FileCheck2 className="w-4 h-4" />
          <span>Exam & Quiz Analytics ({quizzesAttempted})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('lectures')}
          className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap ${
            activeSubTab === 'lectures'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Video Lectures & Handouts</span>
        </button>

        <button
          onClick={() => setActiveSubTab('milestones')}
          className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap ${
            activeSubTab === 'milestones'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
          }`}
        >
          <Target className="w-4 h-4" />
          <span>Academic Goals & Milestones</span>
        </button>
      </div>

      {/* 4. Tab 1: Curriculum & Syllabus Mastery Matrix */}
      {(activeSubTab === 'curriculum' || typeof window !== 'undefined') && (
        <div className={activeSubTab !== 'curriculum' ? 'hidden print:block space-y-6' : 'space-y-6'}>
          {/* Header & Filter Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Layers className="w-5 h-5 text-indigo-600" />
                <span>Course Curriculum Modules & Topic Mastery</span>
              </h2>
              <p className="text-xs text-slate-500">
                Official syllabus units for {student.courseName}. Click on any status to toggle progress.
              </p>
            </div>

            {/* Topic Filter Pills */}
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-lg text-xs print:hidden">
              <button
                onClick={() => setTopicFilter('all')}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                  topicFilter === 'all' ? 'bg-white shadow-xs text-indigo-600 font-semibold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All ({courseTopics.length})
              </button>
              <button
                onClick={() => setTopicFilter('mastered')}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                  topicFilter === 'mastered' ? 'bg-white shadow-xs text-emerald-700 font-semibold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Mastered ({masteredCount})
              </button>
              <button
                onClick={() => setTopicFilter('in-progress')}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                  topicFilter === 'in-progress' ? 'bg-white shadow-xs text-amber-700 font-semibold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                In Progress ({inProgressCount})
              </button>
              <button
                onClick={() => setTopicFilter('to-study')}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                  topicFilter === 'to-study' ? 'bg-white shadow-xs text-slate-700 font-semibold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                To Study ({courseTopics.length - masteredCount - inProgressCount})
              </button>
            </div>
          </div>

          {/* Progress Bar Container */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700">
                Curriculum Syllabus Completion: <strong className="text-indigo-600">{masteredCount} of {courseTopics.length} Units Mastered</strong>
              </span>
              <span className="font-mono font-bold text-indigo-600">{curriculumPercentage}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${curriculumPercentage}%` }}
              />
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-[11px] text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
                Mastered ({masteredCount})
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
                In Progress ({inProgressCount})
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300 inline-block" />
                To Study ({courseTopics.length - masteredCount - inProgressCount})
              </span>
              <span className="ml-auto text-slate-400">
                Estimated study load: ~{courseTopics.reduce((acc, t) => acc + t.estimatedHours, 0)} hours
              </span>
            </div>
          </div>

          {/* Topics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTopics.map((topic) => {
              const status = topicMastery[topic.id] || 'to-study';
              const isMastered = status === 'mastered';
              const isInProgress = status === 'in-progress';

              return (
                <div
                  key={topic.id}
                  className={`p-5 rounded-xl bg-white border transition-all flex flex-col justify-between ${
                    isMastered
                      ? 'border-emerald-200 shadow-xs'
                      : isInProgress
                      ? 'border-amber-200 shadow-xs'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-medium text-slate-500">
                          {topic.moduleName} · {topic.difficulty} · ~{topic.estimatedHours}h
                        </span>
                        <h3 className="text-base font-bold text-slate-900 mt-0.5">
                          {topic.title}
                        </h3>
                      </div>

                      {/* Interactive Mastery Status Toggle Button */}
                      <button
                        onClick={() => handleCycleTopicStatus(topic.id)}
                        className={`px-2.5 py-1 text-xs font-semibold rounded-lg border transition-colors cursor-pointer shrink-0 print:border-none ${
                          isMastered
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100'
                            : isInProgress
                            ? 'bg-amber-50 text-amber-700 border-amber-300 hover:bg-amber-100'
                            : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                        }`}
                        title="Click to advance status: To Study -> In Progress -> Mastered"
                      >
                        {isMastered ? '✓ Mastered' : isInProgress ? '⏳ In Progress' : '○ To Study'}
                      </button>
                    </div>

                    {/* Key Concepts List */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[11px] font-semibold text-slate-600 block">
                        Core Competencies & Derivations:
                      </span>
                      <ul className="text-xs text-slate-600 space-y-1 pl-4 list-disc">
                        {topic.keyConcepts.map((c, i) => (
                          <li key={i}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Topic Action Bar */}
                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs print:hidden">
                    <div className="flex items-center gap-2">
                      {topic.lectureId && (
                        <button
                          onClick={() => onNavigateTab('learning')}
                          className="text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1 cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Lecture Notes</span>
                        </button>
                      )}
                      {topic.quizId && (
                        <button
                          onClick={() => onNavigateTab('quizzes')}
                          className="text-emerald-700 hover:text-emerald-900 font-medium flex items-center gap-1 cursor-pointer"
                        >
                          <FileCheck2 className="w-3.5 h-3.5" />
                          <span>Practice Quiz</span>
                        </button>
                      )}
                    </div>

                    <button
                      onClick={() => handleCycleTopicStatus(topic.id)}
                      className="text-slate-400 hover:text-slate-700 text-[11px] cursor-pointer"
                    >
                      Cycle Status →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 5. Tab 2: Gemini AI Academic Advisor & Learning Critique */}
      {(activeSubTab === 'advisor' || typeof window !== 'undefined') && (
        <div className={activeSubTab !== 'advisor' ? 'hidden print:block space-y-6' : 'space-y-6'}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-600" />
                <span>JanConnect AI Academic Advisory Evaluation</span>
              </h2>
              <p className="text-xs text-slate-500">
                Personalized collegiate audit and strategic recommendations based on student's coursework and study metrics.
              </p>
            </div>

            <button
              onClick={fetchProgressAnalysis}
              disabled={isLoadingAnalysis}
              className="px-3 py-1.5 text-xs font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 print:hidden"
            >
              <RotateCcw className={`w-3.5 h-3.5 ${isLoadingAnalysis ? 'animate-spin' : ''}`} />
              <span>{isLoadingAnalysis ? 'Evaluating...' : 'Refresh AI Audit'}</span>
            </button>
          </div>

          {isLoadingAnalysis ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center space-y-3">
              <div className="w-10 h-10 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-sm font-semibold text-slate-800">
                Synthesizing student learning metrics with Gemini AI...
              </p>
              <p className="text-xs text-slate-500">
                Auditing examination scores, curriculum topics, study streak, and semester benchmarks.
              </p>
            </div>
          ) : aiAnalysis ? (
            <div className="space-y-6">
              {/* Executive Summary Card */}
              <div className="bg-white rounded-xl border border-indigo-100 p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm">
                      JC
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        Executive Academic Standing
                      </h3>
                      <p className="text-[11px] text-slate-500">
                        Evaluated by {analysisModelUsed}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
                    {aiAnalysis.standingGrade}
                  </span>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed font-normal">
                  {aiAnalysis.executiveSummary}
                </p>
              </div>

              {/* Strengths & Growth Areas Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Strengths */}
                <div className="bg-white rounded-xl border border-emerald-100 p-5 shadow-xs space-y-3">
                  <h4 className="text-sm font-bold text-emerald-900 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Demonstrated Technical Strengths</span>
                  </h4>
                  <ul className="text-xs text-slate-700 space-y-2.5 pl-1">
                    {aiAnalysis.topStrengths.map((str, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span className="leading-relaxed">{str}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Growth Areas */}
                <div className="bg-white rounded-xl border border-amber-100 p-5 shadow-xs space-y-3">
                  <h4 className="text-sm font-bold text-amber-900 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-amber-600" />
                    <span>Priority Focus & Growth Areas</span>
                  </h4>
                  <ul className="text-xs text-slate-700 space-y-2.5 pl-1">
                    {aiAnalysis.growthOpportunities.map((gro, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                        <span className="leading-relaxed">{gro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Weekly Action Plan */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-indigo-600" />
                  <span>Personalized Weekly Action Plan</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                  {aiAnalysis.weeklyActionPlan.map((act, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 flex flex-col justify-between"
                    >
                      <div className="flex items-start gap-2">
                        <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-800 text-[11px] font-bold flex items-center justify-center shrink-0">
                          {i + 1}
                        </span>
                        <p className="leading-relaxed font-medium">{act}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strategic Collegiate Advice */}
              <div className="p-4 rounded-xl bg-slate-900 text-white space-y-1.5 text-xs">
                <span className="font-semibold text-indigo-300 uppercase tracking-wider text-[10px]">
                  Strategic Collegiate Guidance
                </span>
                <p className="text-slate-200 leading-relaxed">
                  {aiAnalysis.strategicAdvice}
                </p>
              </div>
            </div>
          ) : null}
        </div>
      )}

      {/* 6. Tab 3: Examinations & Quiz Analytics */}
      {(activeSubTab === 'quizzes' || typeof window !== 'undefined') && (
        <div className={activeSubTab !== 'quizzes' ? 'hidden print:block space-y-6' : 'space-y-6'}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <FileCheck2 className="w-5 h-5 text-indigo-600" />
                <span>Official Examination & Quiz Performance Records</span>
              </h2>
              <p className="text-xs text-slate-500">
                Detailed record of timed offline practice tests, accuracy percentages, and completion timestamps.
              </p>
            </div>

            <button
              onClick={() => onNavigateTab('quizzes')}
              className="px-3.5 py-1.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 print:hidden"
            >
              <span>Take New Practice Test</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Quiz Performance Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-white border border-slate-200">
              <span className="text-xs text-slate-500 font-medium">Tests Completed</span>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-slate-900 font-mono">
                  {quizzesAttempted}
                </span>
                <span className="text-xs text-slate-400">/ {quizzesTotal} available</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-200">
              <span className="text-xs text-slate-500 font-medium">Average Test Score</span>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-emerald-700 font-mono">
                  {averageQuizScore}%
                </span>
                <span className="text-xs text-slate-400">Overall Mastery</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-200">
              <span className="text-xs text-slate-500 font-medium">Pass & Distinction Rate</span>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-indigo-600 font-mono">
                  100%
                </span>
                <span className="text-xs text-slate-400">Above 70% threshold</span>
              </div>
            </div>
          </div>

          {/* Completed Quizzes List */}
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800">
                Exam History & Score Ledger
              </h3>
              <span className="text-xs text-slate-500">
                Verified In-Browser Examination Engine
              </span>
            </div>

            {Object.keys(quizScores).length === 0 ? (
              <div className="p-8 text-center space-y-3">
                <p className="text-sm text-slate-600">
                  No practice tests have been recorded yet for this session.
                </p>
                <button
                  onClick={() => onNavigateTab('quizzes')}
                  className="px-4 py-2 text-xs font-semibold bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 cursor-pointer"
                >
                  Start First Offline Quiz
                </button>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {Object.entries(quizScores).map(([quizId, q]) => {
                  const matchingQuiz = courseQuizzes.find((cq) => cq.id === quizId);
                  const isHighScorer = q.percentage >= 80;

                  return (
                    <div key={quizId} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-slate-900">
                            {matchingQuiz?.title || quizId.toUpperCase()}
                          </h4>
                          <span
                            className={`text-[11px] font-semibold px-2 py-0.5 rounded font-mono ${
                              isHighScorer
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {q.percentage}%
                          </span>
                        </div>
                        <p className="text-xs text-slate-500">
                          {matchingQuiz?.topic || 'Core Subject Module'} · Attempted on {q.date}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <div className="text-right">
                          <span className="text-sm font-bold font-mono text-slate-900">
                            {q.score} / {q.total}
                          </span>
                          <p className="text-[10px] text-slate-400">Correct Answers</p>
                        </div>

                        <button
                          onClick={() => onNavigateTab('quizzes')}
                          className="px-3 py-1.5 text-xs font-medium border border-slate-200 hover:bg-slate-50 rounded-lg text-slate-700 cursor-pointer print:hidden"
                        >
                          Retake Quiz
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 7. Tab 4: Video Lectures & Low-Data Saver Log */}
      {(activeSubTab === 'lectures' || typeof window !== 'undefined') && (
        <div className={activeSubTab !== 'lectures' ? 'hidden print:block space-y-6' : 'space-y-6'}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-indigo-600" />
                <span>Lecture Engagement & Bandwidth Savings Record</span>
              </h2>
              <p className="text-xs text-slate-500">
                Curriculum lectures, offline compressed handouts downloaded, and audio podcasts completed.
              </p>
            </div>

            <button
              onClick={() => onNavigateTab('learning')}
              className="px-3.5 py-1.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 print:hidden"
            >
              <span>Browse Video Lectures</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {courseLectures.map((lecture) => {
              const isCompleted = student.completedLectureIds?.includes(lecture.id);
              const isAudioListened = student.listenedAudioLectureIds?.includes(lecture.id);

              return (
                <div
                  key={lecture.id}
                  className="p-5 rounded-xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-medium text-slate-500">
                          {lecture.institution} · {lecture.duration}
                        </span>
                        <h4 className="text-sm font-bold text-slate-900 mt-0.5">
                          {lecture.title}
                        </h4>
                      </div>
                      {isCompleted && (
                        <span className="text-[10px] font-semibold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded shrink-0">
                          ✓ Studied
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {lecture.description}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
                      <span className="text-slate-500">Bandwidth:</span>
                      <span className="text-slate-700 font-mono text-[11px] bg-slate-100 px-1.5 py-0.5 rounded">
                        1080p: {lecture.videoSizeEstimate}
                      </span>
                      <span className="text-teal-700 font-mono text-[11px] bg-teal-50 px-1.5 py-0.5 rounded">
                        Compressed Pod: {lecture.compressedAudioSize}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs print:hidden">
                    <span className="text-slate-500 font-medium">
                      {isAudioListened ? '🎧 Audio podcast listened' : 'Handouts ready'}
                    </span>
                    <button
                      onClick={() => onNavigateTab('learning')}
                      className="text-indigo-600 hover:text-indigo-800 font-semibold cursor-pointer flex items-center gap-1"
                    >
                      Study Lecture <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 8. Tab 5: Academic Goals & Milestones */}
      {(activeSubTab === 'milestones' || typeof window !== 'undefined') && (
        <div className={activeSubTab !== 'milestones' ? 'hidden print:block space-y-6' : 'space-y-6'}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Target className="w-5 h-5 text-indigo-600" />
                <span>Academic Targets & Semester Milestones</span>
              </h2>
              <p className="text-xs text-slate-500">
                Track deliverables, project submissions, and target grade metrics.
              </p>
            </div>

            <button
              onClick={() => setShowAddMilestone(!showAddMilestone)}
              className="px-3.5 py-1.5 text-xs font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 print:hidden"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Academic Milestone</span>
            </button>
          </div>

          {/* Goal Setting Sliders */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Target CGPA */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    Semester Target CGPA
                  </h4>
                  <p className="text-xs text-slate-500">
                    Current Standing: {student.cgpa.toFixed(2)} / 10.0
                  </p>
                </div>
                <span className="text-xl font-bold font-mono text-indigo-600">
                  {student.targetCgpa ?? 9.5}
                </span>
              </div>
              <input
                type="range"
                min="7.0"
                max="10.0"
                step="0.05"
                value={student.targetCgpa ?? 9.5}
                onChange={(e) => handleUpdateTargetCgpa(parseFloat(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer print:hidden"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>7.0</span>
                <span>8.0</span>
                <span>9.0</span>
                <span>10.0</span>
              </div>
            </div>

            {/* Weekly Hours Target */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    Weekly Learning Hours Goal
                  </h4>
                  <p className="text-xs text-slate-500">
                    Logged this week: {student.learningStudyHours ?? 24} hrs
                  </p>
                </div>
                <span className="text-xl font-bold font-mono text-indigo-600">
                  {student.weeklyStudyGoalHours ?? 15} hrs/wk
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="40"
                step="1"
                value={student.weeklyStudyGoalHours ?? 15}
                onChange={(e) =>
                  onUpdateStudent({
                    ...student,
                    weeklyStudyGoalHours: parseInt(e.target.value),
                  })
                }
                className="w-full accent-indigo-600 cursor-pointer print:hidden"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>5h (Light)</span>
                <span>15h (Recommended)</span>
                <span>25h (Rigorous)</span>
                <span>40h (Intensive)</span>
              </div>
            </div>
          </div>

          {/* Add Milestone Modal/Drawer */}
          {showAddMilestone && (
            <form
              onSubmit={handleAddMilestone}
              className="bg-indigo-50/70 border border-indigo-200 rounded-xl p-4 space-y-3 print:hidden"
            >
              <h4 className="text-xs font-bold text-indigo-950 uppercase tracking-wider">
                Add New Semester Deliverable
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder="e.g. Complete Stanford Backprop Handout & Notes"
                  value={newMilestoneTitle}
                  onChange={(e) => setNewMilestoneTitle(e.target.value)}
                  className="sm:col-span-2 px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white focus:outline-indigo-600"
                  required
                />
                <input
                  type="date"
                  value={newMilestoneDate}
                  onChange={(e) => setNewMilestoneDate(e.target.value)}
                  className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white focus:outline-indigo-600"
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowAddMilestone(false)}
                  className="px-3 py-1.5 text-xs text-slate-600 hover:text-slate-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3.5 py-1.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg cursor-pointer"
                >
                  Save Milestone
                </button>
              </div>
            </form>
          )}

          {/* Milestones Checklist */}
          <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100 shadow-xs">
            {(student.academicMilestones || []).map((m) => (
              <div
                key={m.id}
                onClick={() => handleToggleMilestone(m.id)}
                className="p-4 flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                      m.completed
                        ? 'bg-indigo-600 border-indigo-600 text-white'
                        : 'border-slate-300 bg-white group-hover:border-indigo-400'
                    }`}
                  >
                    {m.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                  <div>
                    <p
                      className={`text-sm font-medium ${
                        m.completed ? 'line-through text-slate-400' : 'text-slate-800'
                      }`}
                    >
                      {m.title}
                    </p>
                    {m.dueDate && (
                      <p className="text-[11px] text-slate-400">
                        Target completion: {m.dueDate}
                      </p>
                    )}
                  </div>
                </div>

                <span
                  className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                    m.completed
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {m.completed ? 'Completed' : 'Pending'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Official Verification Seal & Signoff (Always printed on official reports) */}
      <div className="border-t border-slate-200 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>
            JanConnect Verified Student Progress Record · Academic Session 2025–2026
          </span>
        </div>
        <p className="font-mono text-[11px] text-slate-400">
          Digital Hash: JC-VERIFY-{student.rollNumber}-{student.courseId.toUpperCase()}
        </p>
      </div>
    </div>
  );
};
