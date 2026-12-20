import React from 'react';
import { StudentProfile } from '../types';
import { UserCheck, ShieldCheck, Sparkles, Wifi, WifiOff } from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';
import { RegionalLanguageBar } from './RegionalLanguageBar';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  student: StudentProfile;
  onOpenLoginModal: () => void;
  onSignOut: () => void;
  isOnline?: boolean;
  isSimulatedOffline?: boolean;
  onToggleSimulatedOffline?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  student,
  onOpenLoginModal,
  onSignOut,
  isOnline = true,
  isSimulatedOffline = false,
  onToggleSimulatedOffline,
}) => {
  const { t } = useLanguage();

  const navItems = [
    { id: 'dashboard', label: t('tab_dashboard') },
    { id: 'courses', label: t('tab_courses') },
    { id: 'progress', label: t('tab_progress') },
    { id: 'chat', label: t('tab_chat'), isAi: true },
    { id: 'learning', label: t('tab_learning') },
    { id: 'scholarships', label: t('tab_scholarships') },
    { id: 'competitions', label: t('tab_competitions') },
    { id: 'quizzes', label: t('tab_quizzes') },
    { id: 'downloads', label: t('tab_downloads') },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Zone 1: Single text element wordmark */}
          <button
            onClick={() => setActiveTab('dashboard')}
            className="text-left group cursor-pointer focus:outline-none"
          >
            <span className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors">
              JanConnect
            </span>
          </button>

          {/* Zone 2: Primary navigation (centered or inline) */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-1.5">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs lg:text-sm rounded-lg transition-colors cursor-pointer ${
                    isActive
                      ? 'text-indigo-600 bg-indigo-50/70 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {item.isAi && <Sparkles className="w-3.5 h-3.5 text-indigo-500" />}
                  <span>{item.label}</span>
                  {item.isAi && (
                    <span className="text-[10px] uppercase font-bold bg-indigo-100 text-indigo-700 px-1 py-0.2 rounded font-mono">
                      AI
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1-2 primary actions + PWA Install + Connectivity status + Regional Language */}
          <div className="flex items-center gap-2">
            {/* Regional Indian Language Picker & Accessibility */}
            <RegionalLanguageBar variant="navbar" />

            {/* Install PWA Button */}
            <PWAInstallButton />

            {/* Offline/Online Status Badge (Clickable for simulation test) */}
            {onToggleSimulatedOffline && (
              <button
                onClick={onToggleSimulatedOffline}
                className={`hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-mono border transition ${
                  !isOnline
                    ? 'bg-amber-50 text-amber-800 border-amber-300 hover:bg-amber-100'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                }`}
                title={
                  !isOnline
                    ? 'Currently Offline. Click to toggle online.'
                    : 'Currently Online. Click to simulate offline mode.'
                }
              >
                {!isOnline ? (
                  <>
                    <WifiOff className="w-3 h-3 text-amber-600" />
                    <span>{t('offline_badge')}</span>
                  </>
                ) : (
                  <>
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>{t('online_badge')}</span>
                  </>
                )}
              </button>
            )}

            <button
              onClick={onOpenLoginModal}
              className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-lg border border-slate-200 hover:border-slate-300 bg-slate-50/80 hover:bg-slate-100 transition-colors cursor-pointer text-left"
              title="Click to edit credentials or switch student account"
            >
              <div className="w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold uppercase shadow-xs">
                {student.name.charAt(0)}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-semibold text-slate-900 leading-tight truncate max-w-[130px]">
                  {student.name}
                </p>
                <p className="text-[10px] text-slate-500 leading-none truncate max-w-[130px]">
                  {student.rollNumber}
                </p>
              </div>
              <span className="text-xs text-indigo-600 font-medium ml-1 hidden lg:inline">
                {t('edit_profile')}
              </span>
            </button>

            <button
              onClick={onSignOut}
              className="px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
              title="Return to Registration / Login screen"
            >
              {t('sign_out')}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div className="flex md:hidden overflow-x-auto py-2 gap-1 border-t border-slate-100 no-scrollbar">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`px-2.5 py-1 text-xs whitespace-nowrap font-medium rounded-md transition-colors cursor-pointer ${
                activeTab === item.id
                  ? 'text-indigo-600 bg-indigo-50 font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
