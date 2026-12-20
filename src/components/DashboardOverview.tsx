import React from 'react';
import { StudentProfile } from '../types';
import { SCHOLARSHIPS } from '../data/scholarshipsData';
import { COMPETITIONS } from '../data/competitionsData';
import { QUIZ_MODULES } from '../data/quizzesData';
import { DOWNLOAD_RESOURCES } from '../data/downloadsData';
import { COURSES } from '../data/coursesData';
import { StudentProfileCard } from './StudentProfileCard';
import { getDaysRemaining } from '../utils/helpers';
import { useLanguage } from '../context/LanguageContext';
import { 
  Award, 
  Trophy, 
  FileCheck2, 
  DownloadCloud, 
  MessageSquare, 
  ArrowRight, 
  Calendar,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Youtube,
  Headphones,
  FileText,
  Camera,
  Languages,
  BarChart3,
  GraduationCap,
  BookOpen,
  Globe2
} from 'lucide-react';

interface DashboardOverviewProps {
  student: StudentProfile;
  onOpenEditModal: () => void;
  onSelectCourse: (courseId: string) => void;
  onNavigateTab: (tab: string) => void;
  onUpdateStudent: (updated: StudentProfile) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  student,
  onOpenEditModal,
  onSelectCourse,
  onNavigateTab,
  onUpdateStudent,
}) => {
  const { languageMeta, t } = useLanguage();
  const currentCourse = COURSES.find((c) => c.id === student.courseId) || COURSES[0];

  // Top 3 Scholarships matching student's course
  const topScholarships = SCHOLARSHIPS.filter(
    (s) => s.courseIds.includes(student.courseId) || s.courseIds.includes('all')
  ).slice(0, 3);

  // Top 3 Competitions matching student's course
  const topCompetitions = COMPETITIONS.filter(
    (c) => c.courseIds.includes(student.courseId) || c.courseIds.includes('all')
  ).slice(0, 3);

  // Quizzes for course
  const courseQuizzes = QUIZ_MODULES.filter((q) => q.courseId === student.courseId);

  // Resources for course
  const courseResources = DOWNLOAD_RESOURCES.filter(
    (r) => r.courseId === student.courseId || r.courseId === 'all'
  );

  return (
    <div className="space-y-8">
      {/* 1. Student Profile Header Card */}
      <StudentProfileCard
        student={student}
        onOpenEditModal={onOpenEditModal}
        onSelectCourse={onSelectCourse}
        onNavigateTab={onNavigateTab}
      />

      {/* Student Academic Progress & Learning Mastery Banner */}
      <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5" />
                {t('Academic Learning Progress')}
              </span>
              <span className="text-xs text-slate-400">·</span>
              <span className="text-xs font-medium text-emerald-700">
                {student.cgpa >= 9.0 ? t('First Class with Distinction') : t('Good Standing')}
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900">
              {student.name}'s {t('Progress Report')}: {student.learningStudyHours ?? 26.5}h {t('bandwidth_saved')} · {student.studyStreakDays ?? 12}d
            </h3>
            <p className="text-xs text-slate-500 max-w-2xl leading-relaxed">
              {t('courses_subheading')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => onNavigateTab('progress')}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg text-xs transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer"
          >
            <BarChart3 className="w-4 h-4" />
            <span>{t('Open Progress Report')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Degree-Aligned Courses & Low-Data Compression Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-xl p-5 text-white border border-indigo-500/30 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-300 shrink-0">
            <BookOpen className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 font-mono">
                {t('curated_for_degree')} ({currentCourse.shortCode})
              </span>
              <span className="text-xs text-slate-300">
                {t('free_courses')} & {t('paid_courses')}
              </span>
            </div>
            <h3 className="text-base font-bold text-white">
              {t('Save Mobile Data: Compress Courses to PDF Handout or Low-Data Audio')}
            </h3>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              {t('courses_subheading')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => onNavigateTab('courses')}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg text-xs transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>{t('Explore Courses')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Gemini AI Question Solver & Academic Chatbox Featured Banner */}
      <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-900 rounded-xl p-5 text-white border border-indigo-700/40 shadow-xs relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 relative z-10">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-300 shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-500/30 text-indigo-200 border border-indigo-400/30 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Gemini AI Powered
                </span>
                <span className="text-xs text-slate-300">
                  {languageMeta.nativeName} ({languageMeta.name})
                </span>
              </div>
              <h3 className="text-lg font-bold text-white">
                {t('Ask Questions or Snap Photo Problems — Instant Step-by-Step Solutions')}
              </h3>
              <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                {t('ask_placeholder')}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-2 shrink-0 justify-center">
            <button
              onClick={() => onNavigateTab('chat')}
              className="px-5 py-2.5 bg-indigo-500 hover:bg-indigo-400 text-white font-bold rounded-lg text-xs transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t('Open AI Chatbox & Solver')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <span className="text-[11px] text-center text-slate-400">
              {t('snap_question')}
            </span>
          </div>
        </div>
      </div>

      {/* 2. Personalized Course Opportunity Bars (Scholarships & Competitions) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Scholarships Column */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Award className="w-5 h-5 text-indigo-600" />
                <span>{t('Featured Scholarships')} ({student.courseName})</span>
              </h2>
              <p className="text-xs text-slate-500">
                {t('curated_for_degree')}
              </p>
            </div>
            <button
              onClick={() => onNavigateTab('scholarships')}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer"
            >
              {t('View All')} ({SCHOLARSHIPS.filter((s) => s.courseIds.includes(student.courseId) || s.courseIds.includes('all')).length}) <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {topScholarships.map((s) => {
              const deadline = getDaysRemaining(s.deadline);
              const isApplied = student.appliedScholarshipIds.includes(s.id);
              const isSaved = student.savedScholarshipIds.includes(s.id);

              return (
                <div
                  key={s.id}
                  onClick={() => onNavigateTab('scholarships')}
                  className="p-4 rounded-xl bg-white border border-slate-200 hover:border-slate-300 hover:shadow-xs transition-all cursor-pointer space-y-2 group"
                >
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-semibold text-indigo-600">{s.awardType}</span>
                    <span className="font-mono text-slate-900 font-bold">{s.amount}</span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {s.title}
                  </h3>

                  <div className="flex items-center justify-between text-xs text-slate-500 pt-1 border-t border-slate-100">
                    <span>{s.provider}</span>
                    <span className="flex items-center gap-1 font-medium text-slate-600">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {deadline.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Competitions Column */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                <span>{t('Upcoming Competitions & Hackathons')}</span>
              </h2>
              <p className="text-xs text-slate-500">
                {t('curated_for_degree')}
              </p>
            </div>
            <button
              onClick={() => onNavigateTab('competitions')}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer"
            >
              {t('View All')} ({COMPETITIONS.filter((c) => c.courseIds.includes(student.courseId) || c.courseIds.includes('all')).length}) <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {topCompetitions.map((comp) => {
              const deadline = getDaysRemaining(comp.deadline);
              const isRegistered = student.registeredCompetitionIds.includes(comp.id);

              return (
                <div
                  key={comp.id}
                  onClick={() => onNavigateTab('competitions')}
                  className="p-4 rounded-xl bg-white border border-slate-200 hover:border-slate-300 hover:shadow-xs transition-all cursor-pointer space-y-2 group"
                >
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-semibold text-indigo-600">{comp.category}</span>
                    <span className="font-mono text-emerald-700 font-bold">{comp.prizePool}</span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {comp.title}
                  </h3>

                  <div className="flex items-center justify-between text-xs text-slate-500 pt-1 border-t border-slate-100">
                    <span>{comp.organizer}</span>
                    <span className="flex items-center gap-1 font-medium text-slate-600">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {deadline.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Six-Deck Quick Features (Courses, Progress Report, AI Chatbox, Video Lectures, Offline Quizzes, Downloads) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-4 border-t border-slate-200">
        {/* Academic Courses (Free & Paid) Box */}
        <div
          onClick={() => onNavigateTab('courses')}
          className="p-5 rounded-xl bg-white border border-slate-200 hover:border-indigo-400 hover:shadow-xs transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  Academic Courses
                </h3>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-bold font-mono">
                  Free & Paid
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Curated NPTEL, SWAYAM, MIT, Harvard & Coursera courses matching your chosen degree, with 1-click PDF & audio low-data compression.
              </p>
            </div>
          </div>
          <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-emerald-700 font-semibold">99% Internet Saver</span>
            <span className="font-semibold text-indigo-600 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
              Explore Courses <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Student Progress Report Box */}
        <div
          onClick={() => onNavigateTab('progress')}
          className="p-5 rounded-xl bg-white border border-slate-200 hover:border-indigo-400 hover:shadow-xs transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  Progress Report
                </h3>
                <span className="text-[10px] bg-indigo-100 text-indigo-800 px-1.5 py-0.5 rounded font-bold font-mono">
                  Report
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Semester learning scorecard, syllabus topic mastery, practice quiz metrics, printable transcript, and Gemini AI advisory.
              </p>
            </div>
          </div>
          <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-indigo-700 font-semibold">{student.learningStudyHours ?? 26.5}h Logged</span>
            <span className="font-semibold text-indigo-600 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
              View Report <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Gemini AI Academic Chatbox & Solver Box */}
        <div
          onClick={() => onNavigateTab('chat')}
          className="p-5 rounded-xl bg-white border border-slate-200 hover:border-indigo-400 hover:shadow-xs transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  AI Chatbox & Solver
                </h3>
                <span className="text-[10px] bg-indigo-100 text-indigo-800 px-1.5 py-0.5 rounded font-bold font-mono">
                  Gemini
                </span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-semibold">
                  14 Indian Languages
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Ask any question or upload a photo in {languageMeta.nativeName} ({languageMeta.name}) or 13 other regional languages. Step-by-step proofs & voice audio read-aloud.
              </p>
            </div>
          </div>
          <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-indigo-700 font-semibold flex items-center gap-1">
              <Globe2 className="w-3.5 h-3.5" />
              <span>{languageMeta.nativeName} Active</span>
            </span>
            <span className="font-semibold text-indigo-600 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
              Ask AI in {languageMeta.name} <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Video Lectures & Low-Data Saver Box */}
        <div
          onClick={() => onNavigateTab('learning')}
          className="p-5 rounded-xl bg-white border border-slate-200 hover:border-red-300 hover:shadow-xs transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center">
              <Youtube className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-base font-bold text-slate-900 group-hover:text-red-600 transition-colors">
                  {t('Video Lectures')}
                </h3>
                <span className="text-[10px] bg-red-100 text-red-700 px-1.5 py-0.5 rounded font-bold font-mono">
                  YouTube
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                {t('courses_subheading')}
              </p>
            </div>
          </div>
          <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-emerald-700 font-semibold">{t('bandwidth_saved')}</span>
            <span className="font-semibold text-red-600 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
              {t('listen_lecture')} <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Offline Quizzes Box */}
        <div
          onClick={() => onNavigateTab('quizzes')}
          className="p-5 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 hover:shadow-xs transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                {t('Offline Quizzes')}
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                {t('Course Quizzes & Practice Tests')} - {t('offline_badge')}
              </p>
            </div>
          </div>
          <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">{courseQuizzes.length} {t('Offline Quizzes')}</span>
            <span className="font-semibold text-indigo-600 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
              {t('View All')} <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Download Section Box */}
        <div
          onClick={() => onNavigateTab('downloads')}
          className="p-5 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 hover:shadow-xs transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center">
              <DownloadCloud className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                {t('Download Section')}
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                {t('Offline Academic Downloads')} - {t('download_notes')}
              </p>
            </div>
          </div>
          <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">{courseResources.length} {t('download_notes')}</span>
            <span className="font-semibold text-indigo-600 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
              {t('View All')} <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
