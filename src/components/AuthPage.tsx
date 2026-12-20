import React, { useState } from 'react';
import { StudentProfile } from '../types';
import { COURSES, DEMO_PROFILES } from '../data/coursesData';
import { RegionalLanguageBar } from './RegionalLanguageBar';
import { useLanguage } from '../context/LanguageContext';
import { 
  GraduationCap, 
  Building2, 
  BookOpen, 
  Calendar, 
  Hash, 
  Mail, 
  Award, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck,
  UserPlus,
  LogIn,
  Camera,
  WifiOff,
  BarChart3
} from 'lucide-react';

interface AuthPageProps {
  onLoginSuccess: (student: StudentProfile) => void;
  initialMode?: 'register' | 'login';
}

export const AuthPage: React.FC<AuthPageProps> = ({
  onLoginSuccess,
  initialMode = 'register',
}) => {
  const { language, t } = useLanguage();
  const [mode, setMode] = useState<'register' | 'login'>(initialMode);
  
  // Registration Form State
  const [name, setName] = useState('');
  const [college, setCollege] = useState('');
  const [department, setDepartment] = useState('');
  const [courseId, setCourseId] = useState(COURSES[0].id);
  const [year, setYear] = useState('1st Year (Semester 1)');
  const [rollNumber, setRollNumber] = useState('');
  const [email, setEmail] = useState('');
  const [cgpa, setCgpa] = useState('8.50');
  const [bio, setBio] = useState('');

  // Sign In / Quick Switch State
  const [selectedDemoId, setSelectedDemoId] = useState(DEMO_PROFILES[0].id);

  const selectedCourseObj = COURSES.find((c) => c.id === courseId) || COURSES[0];

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !college.trim()) return;

    const generatedRoll = rollNumber.trim() || `${selectedCourseObj.shortCode.replace(/[^a-zA-Z]/g, '').slice(0, 3).toUpperCase()}-2026-${Math.floor(100 + Math.random() * 900)}`;
    const parsedCgpa = parseFloat(cgpa) ? Math.min(10, Math.max(0, parseFloat(cgpa))) : 8.5;

    const newStudent: StudentProfile = {
      id: `std_${Date.now()}`,
      name: name.trim(),
      college: college.trim(),
      department: department.trim() || `${selectedCourseObj.name} Department`,
      year: year.trim(),
      rollNumber: generatedRoll,
      courseId: selectedCourseObj.id,
      courseName: selectedCourseObj.name,
      email: email.trim() || `${name.toLowerCase().replace(/\s+/g, '.')}@${college.toLowerCase().replace(/[^a-z0-9]/g, '') || 'university'}.edu`,
      cgpa: parsedCgpa,
      avatarSeed: name.trim(),
      bio: bio.trim() || `Undergraduate student passionate about ${selectedCourseObj.name} coursework and competitive challenges.`,
      joinedDate: 'Sep 2026',
      savedScholarshipIds: [],
      appliedScholarshipIds: [],
      registeredCompetitionIds: [],
      completedQuizIds: [],
      quizScores: {},
      downloadedResourceIds: [],
      preferredLanguage: language,
    };

    onLoginSuccess(newStudent);
  };

  const handleQuickLogin = (demoProfile: StudentProfile) => {
    onLoginSuccess({
      ...demoProfile,
      preferredLanguage: language,
    });
  };

  const academicYears = [
    '1st Year (Semester 1 & 2)',
    '2nd Year (Semester 3 & 4)',
    '3rd Year (Semester 5 & 6)',
    '4th Year (Semester 7 & 8)',
    'Postgraduate / Masters (Year 1)',
    'Postgraduate / Masters (Year 2)',
    'Ph.D. / Research Scholar',
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
      {/* Top Brand Bar */}
      <header className="border-b border-slate-800/80 bg-slate-950/40 backdrop-blur-md px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white shadow-xs">
              JC
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white">JanConnect</span>
              <span className="hidden sm:inline-block ml-2 text-xs text-slate-400 border-l border-slate-700 pl-2">
                Student Academic & Opportunity Gateway
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Regional Language Picker for India */}
            <RegionalLanguageBar variant="auth" />

            <button
              onClick={() => setMode(mode === 'register' ? 'login' : 'register')}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-700 hover:border-slate-600 bg-slate-800/80 hover:bg-slate-800 text-slate-200 transition-colors cursor-pointer"
            >
              {mode === 'register' ? t('Sign In / Demo Accounts') : t('New Registration')}
            </button>
          </div>
        </div>
      </header>

      {/* Main Registration & Login Split View */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 w-full items-center">
          
          {/* Left Column: JanConnect Identity & Core Academic Features */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-700/50 text-indigo-300 text-xs font-medium">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                <span>{t('All-in-One Student Academic Platform')}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                JanConnect
              </h1>
              <p className="text-sm font-semibold text-indigo-300">
                {t('app_subtitle')}
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                {t('courses_subheading')}
              </p>
            </div>

            {/* JanConnect Comprehensive Feature Grid */}
            <div className="space-y-2.5 pt-1">
              {/* Feature 1: Gemini AI Question Solver */}
              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-indigo-600/40 transition">
                <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0 mt-0.5">
                  <Camera className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <span>AI Question Solver & Academic Chatbox</span>
                    <span className="text-[10px] font-mono px-1 py-0.2 bg-indigo-900/60 text-indigo-300 rounded border border-indigo-700/50">Gemini</span>
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                    Snap photos of exam questions or type complex problems to receive instant step-by-step mathematical proofs and derivations in English, Hindi, and Hinglish.
                  </p>
                </div>
              </div>

              {/* Feature 2: Curated Courses & Low-Data Compression */}
              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-indigo-600/40 transition">
                <div className="w-8 h-8 rounded-lg bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <span>Degree Courses & Low-Data Compression</span>
                    <span className="text-[10px] font-mono px-1 py-0.2 bg-emerald-900/60 text-emerald-300 rounded border border-emerald-700/50">Free & Paid</span>
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                    Explore NPTEL, SWAYAM, MIT & Coursera courses matched to your degree. 1-click compress heavy lectures into compact PDF notes (&lt; 100 KB) or spoken audio podcasts to save up to 99% mobile internet.
                  </p>
                </div>
              </div>

              {/* Feature 3: 100% Offline PWA Mode */}
              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-indigo-600/40 transition">
                <div className="w-8 h-8 rounded-lg bg-amber-600/20 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                  <WifiOff className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <span>100% Offline Mode & On-Device Engine</span>
                    <span className="text-[10px] font-mono px-1 py-0.2 bg-amber-900/60 text-amber-300 rounded border border-amber-700/50">PWA</span>
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                    No internet required. The On-Device Academic Reasoning Engine, timed practice exams, formula cheat sheets, and curriculum trackers run completely offline in your browser.
                  </p>
                </div>
              </div>

              {/* Feature 4: Scholarships & Competitions */}
              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-indigo-600/40 transition">
                <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200">
                    Course-Specific Grants & Hackathons
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                    Personalized scholarships, research fellowships, and national hackathons filtered precisely for your GPA, year, and academic department.
                  </p>
                </div>
              </div>

              {/* Feature 5: Progress Report & Academic Advisor */}
              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-indigo-600/40 transition">
                <div className="w-8 h-8 rounded-lg bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0 mt-0.5">
                  <BarChart3 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200">
                    Progress Report & AI Academic Critique
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                    Track syllabus unit mastery, log study streaks, monitor bandwidth saved via compression, and generate official printable academic performance transcripts.
                  </p>
                </div>
              </div>
            </div>

            {/* Live active disciplines count */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1.5 text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
                <span>6 Degree Disciplines Supported</span>
              </span>
              <span className="font-mono text-indigo-400 font-semibold">CSE · ECE · MECH · BIOTECH · BBA · CIVIL</span>
            </div>
          </div>

          {/* Right Column: Interactive Registration & Login Card */}
          <div className="lg:col-span-7">
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              
              {/* Mode Toggle Header */}
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-800">
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    {mode === 'register' ? (
                      <>
                        <UserPlus className="w-5 h-5 text-indigo-400" />
                        <span>{t('New Registration')}</span>
                      </>
                    ) : (
                      <>
                        <LogIn className="w-5 h-5 text-indigo-400" />
                        <span>{t('sign_in')}</span>
                      </>
                    )}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    {mode === 'register' 
                      ? t('app_subtitle')
                      : t('Sign In / Demo Accounts')}
                  </p>
                </div>

                <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800 shrink-0">
                  <button
                    type="button"
                    onClick={() => setMode('register')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      mode === 'register' 
                        ? 'bg-indigo-600 text-white font-semibold shadow-xs' 
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {t('register')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('login')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      mode === 'login' 
                        ? 'bg-indigo-600 text-white font-semibold shadow-xs' 
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {t('sign_in')}
                  </button>
                </div>
              </div>

              {/* REGISTER MODE */}
              {mode === 'register' && (
                <form onSubmit={handleRegister} className="space-y-4">
                  {/* Name Input */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Student Full Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Tanushree Roy"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-900/90 border border-slate-800 focus:border-indigo-500 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  {/* College & Department Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-indigo-400" />
                        <span>College / University Details <span className="text-rose-400">*</span></span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. National Institute of Technology, Trichy"
                        value={college}
                        onChange={(e) => setCollege(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-slate-900/90 border border-slate-800 focus:border-indigo-500 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                        <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Department / School</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Dept of Computer Science & Engineering"
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-slate-900/90 border border-slate-800 focus:border-indigo-500 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>

                  {/* Course Chooser Dropdown */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Academic Course / Degree Stream <span className="text-rose-400">*</span></span>
                      </span>
                      <span className="text-[11px] text-indigo-400 font-mono">
                        {selectedCourseObj.shortCode}
                      </span>
                    </label>
                    <select
                      value={courseId}
                      onChange={(e) => setCourseId(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-900/90 border border-slate-800 focus:border-indigo-500 rounded-lg text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
                    >
                      {COURSES.map((course) => (
                        <option key={course.id} value={course.id} className="bg-slate-900 text-white">
                          {course.name} ({course.shortCode}) — {course.category}
                        </option>
                      ))}
                    </select>
                    <p className="text-[11px] text-slate-400 mt-1">
                      {selectedCourseObj.description}
                    </p>
                  </div>

                  {/* Academic Year & Roll Number / CGPA Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Academic Year <span className="text-rose-400">*</span></span>
                      </label>
                      <select
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-900/90 border border-slate-800 focus:border-indigo-500 rounded-lg text-xs text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
                      >
                        {academicYears.map((yr, idx) => (
                          <option key={idx} value={yr} className="bg-slate-900 text-white">
                            {yr}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                        <Hash className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Roll / Student ID</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. CS2024-842"
                        value={rollNumber}
                        onChange={(e) => setRollNumber(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-900/90 border border-slate-800 focus:border-indigo-500 rounded-lg text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Cumulative CGPA</span>
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        max="10"
                        placeholder="e.g. 9.18"
                        value={cgpa}
                        onChange={(e) => setCgpa(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-900/90 border border-slate-800 focus:border-indigo-500 rounded-lg text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>

                  {/* University Email */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-indigo-400" />
                      <span>University Student Email</span>
                    </label>
                    <input
                      type="email"
                      placeholder="student@college.edu"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-900/90 border border-slate-800 focus:border-indigo-500 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg hover:shadow-indigo-500/20 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>{t('Enter Student Portal')}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <p className="text-[11px] text-center text-slate-400 mt-2">
                      {t('curated_for_degree')}
                    </p>
                  </div>
                </form>
              )}

              {/* SIGN IN / QUICK DEMO ACCOUNTS MODE */}
              {mode === 'login' && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-400">
                    Select an existing pre-enrolled undergraduate profile or test different engineering & management courses:
                  </p>

                  <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                    {DEMO_PROFILES.map((demo) => {
                      const course = COURSES.find((c) => c.id === demo.courseId);
                      return (
                        <div
                          key={demo.id}
                          onClick={() => handleQuickLogin(demo)}
                          className="p-3.5 rounded-xl border border-slate-800 hover:border-indigo-500/60 bg-slate-900/80 hover:bg-slate-900 transition-all cursor-pointer flex items-center justify-between group"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-xs group-hover:scale-105 transition-transform">
                              {demo.name.charAt(0)}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-sm text-white group-hover:text-indigo-400 transition-colors">
                                  {demo.name}
                                </span>
                                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                                  {demo.rollNumber}
                                </span>
                              </div>
                              <p className="text-xs text-slate-400 truncate max-w-[280px]">
                                {demo.college}
                              </p>
                              <div className="flex items-center gap-2 text-[11px] text-indigo-400 mt-0.5">
                                <span>{demo.courseName}</span>
                                <span className="text-slate-600">·</span>
                                <span>{demo.year}</span>
                                <span className="text-slate-600">·</span>
                                <span className="font-mono text-emerald-400">CGPA {demo.cgpa}</span>
                              </div>
                            </div>
                          </div>

                          <button
                            type="button"
                            className="px-3 py-1.5 text-xs font-semibold text-white bg-slate-800 hover:bg-indigo-600 rounded-lg transition-colors border border-slate-700 shrink-0"
                          >
                            {t('sign_in')} →
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                    <span className="text-xs text-slate-400">Want to create your own profile?</span>
                    <button
                      type="button"
                      onClick={() => setMode('register')}
                      className="text-xs font-bold text-indigo-400 hover:text-indigo-300 cursor-pointer"
                    >
                      Fill Registration Form →
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-4 px-6 text-center text-xs text-slate-400">
        JanConnect Academic System · Verified Student Credential & Opportunity Portal
      </footer>
    </div>
  );
};
