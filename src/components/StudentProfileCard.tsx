import React from 'react';
import { StudentProfile } from '../types';
import { COURSES } from '../data/coursesData';
import { downloadTextFile } from '../utils/helpers';
import { useLanguage } from '../context/LanguageContext';
import { 
  GraduationCap, 
  Building2, 
  Hash, 
  Award, 
  Mail, 
  BookmarkCheck, 
  Trophy, 
  FileCheck2, 
  DownloadCloud,
  Edit3,
  Sparkles,
  BookOpen,
  Camera,
  Languages,
  BarChart3,
  Clock,
  Volume2
} from 'lucide-react';

interface StudentProfileCardProps {
  student: StudentProfile;
  onOpenEditModal: () => void;
  onSelectCourse: (courseId: string) => void;
  onNavigateTab: (tab: string) => void;
}

export const StudentProfileCard: React.FC<StudentProfileCardProps> = ({
  student,
  onOpenEditModal,
  onSelectCourse,
  onNavigateTab,
}) => {
  const { languageMeta, t, speakText, isSpeaking, stopSpeaking } = useLanguage();
  const currentCourse = COURSES.find((c) => c.id === student.courseId) || COURSES[0];

  const handleDownloadIdBadge = () => {
    const textBadge = `=======================================================
JANCONNECT OFFICIAL STUDENT VERIFICATION RECORD
=======================================================
Full Name:        ${student.name}
Roll Number / ID: ${student.rollNumber}
Institution:      ${student.college}
Department:       ${student.department}
Current Standing: ${student.year}
Degree Stream:    ${student.courseName} (${currentCourse.shortCode})
University Email: ${student.email}
Cumulative GPA:   ${student.cgpa} / 10.0

Academic Portfolio Summary:
-------------------------------------------------------
Documented Learning Hours:       ${student.learningStudyHours ?? 26.5} hrs
Active Study Streak:             ${student.studyStreakDays ?? 12} days
Scholarships Saved / Bookmarked: ${student.savedScholarshipIds.length}
Scholarships Applied:           ${student.appliedScholarshipIds.length}
Competitions Registered:        ${student.registeredCompetitionIds.length}
Offline Quizzes Completed:      ${student.completedQuizIds.length}
Resources Downloaded:           ${student.downloadedResourceIds.length}

Verification Hash: JC-AUTH-${Math.random().toString(36).substring(2, 10).toUpperCase()}
Issued Date:       ${new Date().toLocaleDateString()}
=======================================================`;

    downloadTextFile(
      `${student.name.replace(/\s+/g, '_')}_Student_ID_Record.txt`,
      textBadge
    );
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
      {/* Top Banner with subtle geometric gradient */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 px-6 py-5 text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {/* Student Avatar */}
            <div className="relative">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 text-white flex items-center justify-center text-2xl font-bold shadow-md border-2 border-white/20">
                {student.name.charAt(0)}
              </div>
              <div
                className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-slate-900 flex items-center justify-center text-[10px]"
                title="Active Student Account"
              >
                ✓
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                  {student.name}
                </h1>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-white/10 text-indigo-200 border border-white/10">
                  {student.rollNumber}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 flex items-center gap-1.5 mt-0.5">
                <Building2 className="w-3.5 h-3.5 text-indigo-300 shrink-0" />
                <span className="truncate">{student.college}</span>
              </p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => onNavigateTab('courses')}
              className="px-3 py-1.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors shadow-xs flex items-center gap-1.5 cursor-pointer border border-indigo-400/40"
              title="Explore degree-aligned free and paid courses with PDF/Audio compression"
            >
              <BookOpen className="w-3.5 h-3.5 text-indigo-200" />
              <span>{t('Courses')}</span>
            </button>
            <button
              onClick={() => onNavigateTab('progress')}
              className="px-3 py-1.5 text-xs font-semibold bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors border border-white/15 flex items-center gap-1.5 cursor-pointer"
              title="View student academic learning progress report and syllabus mastery"
            >
              <BarChart3 className="w-3.5 h-3.5 text-indigo-200" />
              <span>{t('Progress Report')}</span>
            </button>
            <button
              onClick={() => onNavigateTab('solver')}
              className="px-3 py-1.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors shadow-xs flex items-center gap-1.5 cursor-pointer border border-emerald-400/40"
              title="Snap photo of questions and get solutions in English, Hindi, or Hinglish"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>{t('Snap & Solve')}</span>
              <span className="text-[10px] bg-emerald-700/60 text-emerald-100 px-1 rounded font-mono">AI</span>
            </button>
            <button
              onClick={onOpenEditModal}
              className="px-3 py-1.5 text-xs font-medium bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors border border-white/15 flex items-center gap-1.5 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              {t('Edit Credentials')}
            </button>
            <button
              onClick={handleDownloadIdBadge}
              className="px-3 py-1.5 text-xs font-medium bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors border border-white/15 flex items-center gap-1.5 cursor-pointer"
              title="Download official text transcript record"
            >
              <DownloadCloud className="w-3.5 h-3.5" />
              {t('ID Slip')}
            </button>
          </div>
        </div>
      </div>

      {/* Middle Academic Details & Course Highlight */}
      <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/60">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <span className="text-[11px] font-medium text-slate-500 block mb-0.5">
              {t('CURRENT COURSE / STREAM')}
            </span>
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-indigo-600 shrink-0" />
              <span className="text-sm font-semibold text-slate-900">
                {currentCourse.name}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {t('department_label')}: {student.department}
            </p>
            <button
              onClick={() => onNavigateTab('courses')}
              className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 mt-1 inline-flex items-center gap-1 cursor-pointer"
            >
              {t('Explore Courses')} ({currentCourse.shortCode}) →
            </button>
          </div>

          <div>
            <span className="text-[11px] font-medium text-slate-500 block mb-0.5">
              {t('ACADEMIC STANDING')}
            </span>
            <div className="flex items-center gap-3">
              <div>
                <span className="text-sm font-semibold text-slate-900">{student.year}</span>
                <p className="text-[11px] text-slate-500">{t('Good Standing')}</p>
              </div>
              <div className="h-6 w-px bg-slate-200" />
              <div>
                <span className="text-sm font-bold font-mono text-emerald-700">
                  {student.cgpa} / 10.0
                </span>
                <p className="text-[11px] text-emerald-700 font-medium">{t('Cumulative GPA')}</p>
              </div>
            </div>
          </div>

          <div>
            <span className="text-[11px] font-medium text-slate-500 block mb-0.5">
              {t('COLLEGE CONTACT')}
            </span>
            <p className="text-xs font-mono text-slate-700 truncate">{student.email}</p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {student.college}
            </p>
          </div>
        </div>

        {student.bio && (
          <div className="mt-3 pt-3 border-t border-slate-200/60 text-xs text-slate-600 italic">
            "{student.bio}"
          </div>
        )}
      </div>

      {/* Quick Interactive Course Switcher Bar */}
      <div className="px-6 py-3 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs text-slate-600">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          <span className="font-semibold text-slate-700">Explore Other Academic Streams:</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {COURSES.map((course) => {
            const isSelected = course.id === student.courseId;
            return (
              <button
                key={course.id}
                onClick={() => onSelectCourse(course.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 text-white font-semibold shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
                title={course.name}
              >
                {course.shortCode}
              </button>
            );
          })}
        </div>
      </div>

      {/* Metric Counters Grid (Zero-pill, clean structural stats) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 bg-white">
        <button
          onClick={() => onNavigateTab('progress')}
          className="p-4 text-left hover:bg-indigo-50/50 transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-400 group-hover:text-indigo-600 mb-1">
            <span className="text-[11px] font-medium text-slate-500">Learning Hours</span>
            <Clock className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-xl font-bold font-mono text-slate-900 tabular-nums">
            {student.learningStudyHours ?? 26.5}h
          </div>
          <span className="text-[10px] text-indigo-600 font-medium">Progress report →</span>
        </button>

        <button
          onClick={() => onNavigateTab('solver')}
          className="p-4 text-left hover:bg-emerald-50/50 transition-colors cursor-pointer group"
          title={`AI Question Solver active in ${languageMeta.name} (${languageMeta.nativeName})`}
        >
          <div className="flex items-center justify-between text-slate-400 group-hover:text-emerald-600 mb-1">
            <span className="text-[11px] font-medium text-slate-500">AI Solver ({languageMeta.name})</span>
            <Camera className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-base font-bold text-slate-900 truncate">
            {languageMeta.nativeName}
          </div>
          <span className="text-[10px] text-emerald-600 font-medium">Solve doubts in mother tongue →</span>
        </button>

        <button
          onClick={() => onNavigateTab('learning')}
          className="p-4 text-left hover:bg-slate-50/80 transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-400 group-hover:text-red-600 mb-1">
            <span className="text-[11px] font-medium text-slate-500">Video Lectures</span>
            <BookOpen className="w-4 h-4 text-red-500" />
          </div>
          <div className="text-xl font-bold font-mono text-slate-900 tabular-nums">
            YouTube
          </div>
          <span className="text-[10px] text-red-600 font-medium">PDF/Audio Saver →</span>
        </button>

        <button
          onClick={() => onNavigateTab('scholarships')}
          className="p-4 text-left hover:bg-slate-50/80 transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-400 group-hover:text-indigo-600 mb-1">
            <span className="text-[11px] font-medium text-slate-500">Scholarships</span>
            <BookmarkCheck className="w-4 h-4" />
          </div>
          <div className="text-xl font-bold font-mono text-slate-900 tabular-nums">
            {student.savedScholarshipIds.length}
          </div>
          <span className="text-[10px] text-indigo-600 font-medium">View matching →</span>
        </button>

        <button
          onClick={() => onNavigateTab('scholarships')}
          className="p-4 text-left hover:bg-slate-50/80 transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-400 group-hover:text-indigo-600 mb-1">
            <span className="text-[11px] font-medium text-slate-500">Applied</span>
            <Award className="w-4 h-4" />
          </div>
          <div className="text-xl font-bold font-mono text-slate-900 tabular-nums">
            {student.appliedScholarshipIds.length}
          </div>
          <span className="text-[10px] text-emerald-600 font-medium">Under review →</span>
        </button>

        <button
          onClick={() => onNavigateTab('competitions')}
          className="p-4 text-left hover:bg-slate-50/80 transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-400 group-hover:text-indigo-600 mb-1">
            <span className="text-[11px] font-medium text-slate-500">Competitions</span>
            <Trophy className="w-4 h-4" />
          </div>
          <div className="text-xl font-bold font-mono text-slate-900 tabular-nums">
            {student.registeredCompetitionIds.length}
          </div>
          <span className="text-[10px] text-amber-600 font-medium">Track teams →</span>
        </button>

        <button
          onClick={() => onNavigateTab('quizzes')}
          className="p-4 text-left hover:bg-slate-50/80 transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-400 group-hover:text-indigo-600 mb-1">
            <span className="text-[11px] font-medium text-slate-500">Offline Quizzes</span>
            <FileCheck2 className="w-4 h-4" />
          </div>
          <div className="text-xl font-bold font-mono text-slate-900 tabular-nums">
            {student.completedQuizIds.length}
          </div>
          <span className="text-[10px] text-blue-600 font-medium">Practice tests →</span>
        </button>

        <button
          onClick={() => onNavigateTab('downloads')}
          className="p-4 text-left hover:bg-slate-50/80 transition-colors cursor-pointer group col-span-2 sm:col-span-1"
        >
          <div className="flex items-center justify-between text-slate-400 group-hover:text-indigo-600 mb-1">
            <span className="text-[11px] font-medium text-slate-500">Downloads</span>
            <DownloadCloud className="w-4 h-4" />
          </div>
          <div className="text-xl font-bold font-mono text-slate-900 tabular-nums">
            {student.downloadedResourceIds.length}
          </div>
          <span className="text-[10px] text-purple-600 font-medium">Access files →</span>
        </button>
      </div>
    </div>
  );
};
