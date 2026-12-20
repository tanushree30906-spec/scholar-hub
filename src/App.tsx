import React, { useState, useEffect } from 'react';
import { StudentProfile } from './types';
import { 
  getStoredStudentProfile, 
  saveStudentProfile, 
  isUserLoggedIn, 
  clearStudentSession,
  ensureStudentProgressFields
} from './utils/helpers';
import { COURSES, DEMO_PROFILES } from './data/coursesData';
import { AuthPage } from './components/AuthPage';
import { Navbar } from './components/Navbar';
import { LoginModal } from './components/LoginModal';
import { DashboardOverview } from './components/DashboardOverview';
import { ScholarshipsSection } from './components/ScholarshipsSection';
import { CompetitionsSection } from './components/CompetitionsSection';
import { OfflineQuizzesSection } from './components/OfflineQuizzesSection';
import { LearningSection } from './components/LearningSection';
import { DownloadSection } from './components/DownloadSection';
import { ChatBoxSection } from './components/ChatBoxSection';
import { StudentProgressReport } from './components/StudentProgressReport';
import { CoursesSection } from './components/CoursesSection';
import { OfflineIndicator } from './components/OfflineIndicator';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { useLanguage } from './context/LanguageContext';

export default function App() {
  const { language } = useLanguage();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    // If user previously logged in, stay logged in; if no profile, show login/register page
    return isUserLoggedIn() && getStoredStudentProfile() !== null;
  });

  const [student, setStudent] = useState<StudentProfile>(() => {
    const raw = getStoredStudentProfile() || DEMO_PROFILES[0];
    return ensureStudentProgressFields(raw);
  });

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  // Online / Offline status with optional simulation toggle for testing
  const { isOnline, isSimulatedOffline, toggleSimulatedOffline } = useOnlineStatus();

  // Sync profile to localStorage
  useEffect(() => {
    if (isAuthenticated && student) {
      saveStudentProfile(student);
    }
  }, [student, isAuthenticated]);

  // Keep student profile's preferredLanguage synchronized with LanguageContext
  useEffect(() => {
    if (student && student.preferredLanguage !== language) {
      setStudent((prev) => ({
        ...prev,
        preferredLanguage: language,
      }));
    }
  }, [language]);

  const handleLoginSuccess = (profile: StudentProfile) => {
    setStudent(profile);
    setIsAuthenticated(true);
    setActiveTab('dashboard');
  };

  const handleSignOut = () => {
    clearStudentSession();
    setIsAuthenticated(false);
  };

  const handleUpdateStudent = (updated: StudentProfile) => {
    setStudent(updated);
  };

  const handleSelectCourse = (courseId: string) => {
    const course = COURSES.find((c) => c.id === courseId);
    if (!course) return;
    setStudent((prev) => ({
      ...prev,
      courseId: course.id,
      courseName: course.name,
    }));
  };

  // If user is not yet logged in / registered, show the full Auth / Registration page
  if (!isAuthenticated) {
    return <AuthPage onLoginSuccess={handleLoginSuccess} initialMode="register" />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-900">
      {/* Offline Mode Banner when offline or simulating offline */}
      <OfflineIndicator 
        isOnline={isOnline} 
        isSimulatedOffline={isSimulatedOffline} 
        onToggleSimulatedOffline={toggleSimulatedOffline} 
      />

      {/* 3-Zone Top Navigation Contract */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        student={student}
        onOpenLoginModal={() => setLoginModalOpen(true)}
        onSignOut={handleSignOut}
        isOnline={isOnline}
        isSimulatedOffline={isSimulatedOffline}
        onToggleSimulatedOffline={toggleSimulatedOffline}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <DashboardOverview
            student={student}
            onOpenEditModal={() => setLoginModalOpen(true)}
            onSelectCourse={handleSelectCourse}
            onNavigateTab={setActiveTab}
            onUpdateStudent={handleUpdateStudent}
          />
        )}

        {activeTab === 'courses' && (
          <CoursesSection
            student={student}
            onUpdateStudent={handleUpdateStudent}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'progress' && (
          <StudentProgressReport
            student={student}
            onUpdateStudent={handleUpdateStudent}
            onNavigateTab={setActiveTab}
          />
        )}

        {(activeTab === 'chat' || activeTab === 'solver') && (
          <ChatBoxSection student={student} />
        )}

        {activeTab === 'learning' && (
          <LearningSection
            student={student}
            onUpdateStudent={handleUpdateStudent}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'scholarships' && (
          <ScholarshipsSection
            student={student}
            onUpdateStudent={handleUpdateStudent}
          />
        )}

        {activeTab === 'competitions' && (
          <CompetitionsSection
            student={student}
            onUpdateStudent={handleUpdateStudent}
          />
        )}

        {activeTab === 'quizzes' && (
          <OfflineQuizzesSection
            student={student}
            onUpdateStudent={handleUpdateStudent}
          />
        )}

        {activeTab === 'downloads' && (
          <DownloadSection
            student={student}
            onUpdateStudent={handleUpdateStudent}
          />
        )}
      </main>

      {/* Login & Credentials Modal for fast editing while in portal */}
      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        currentStudent={student}
        onSaveStudent={handleUpdateStudent}
      />

      {/* Quiet Academic Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-800">JanConnect</span>
            <span aria-hidden="true">·</span>
            <span>Student Academic & Opportunity Portal</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setActiveTab('courses')}
              className="hover:text-slate-900 transition-colors cursor-pointer text-indigo-600 font-semibold"
            >
              Academic Courses
            </button>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => setActiveTab('learning')}
              className="hover:text-slate-900 transition-colors cursor-pointer text-red-600 font-semibold"
            >
              Video Lectures
            </button>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => setLoginModalOpen(true)}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Update Credentials
            </button>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => setActiveTab('quizzes')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Offline Quizzes
            </button>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => setActiveTab('downloads')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Downloads Center
            </button>
            <span aria-hidden="true">·</span>
            <button
              onClick={handleSignOut}
              className="text-rose-600 hover:text-rose-700 font-medium transition-colors cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
