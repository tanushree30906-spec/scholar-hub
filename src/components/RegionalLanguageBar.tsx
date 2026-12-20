import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { INDIAN_LANGUAGES, IndianLanguageMeta } from '../i18n/languages';
import { IndianLanguageCode } from '../types';
import { 
  Globe2, 
  Volume2, 
  VolumeX, 
  Check, 
  Search, 
  Sparkles, 
  Type, 
  X,
  ChevronDown
} from 'lucide-react';

interface RegionalLanguageBarProps {
  variant?: 'navbar' | 'auth' | 'floating';
  onLanguageSelected?: (lang: IndianLanguageCode) => void;
}

export const RegionalLanguageBar: React.FC<RegionalLanguageBarProps> = ({
  variant = 'navbar',
  onLanguageSelected,
}) => {
  const { 
    language, 
    setLanguage, 
    languageMeta, 
    t, 
    speakText, 
    stopSpeaking, 
    isSpeaking,
    fontSize,
    setFontSize
  } = useLanguage();

  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Close dropdown on outside click or Esc key
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
      // Focus search input on open
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const filteredLanguages = INDIAN_LANGUAGES.filter((item) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.nativeName.toLowerCase().includes(q) ||
      item.region.toLowerCase().includes(q) ||
      item.script.toLowerCase().includes(q)
    );
  });

  const handleSelectLanguage = useCallback((code: IndianLanguageCode) => {
    setLanguage(code);
    if (onLanguageSelected) {
      onLanguageSelected(code);
    }
    setIsOpen(false);
    setSearchQuery('');
  }, [setLanguage, onLanguageSelected]);

  const handleReadAloudSummary = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSpeaking) {
      stopSpeaking();
    } else {
      const summaryText = `${languageMeta.nativeName}. JanConnect - ${languageMeta.tagline}. ${t('courses_subheading')}.`;
      speakText(summaryText);
    }
  };

  const isAuth = variant === 'auth';

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      {/* Trigger Button with Native Script and Flag */}
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-haspopup="true"
          aria-expanded={isOpen}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition cursor-pointer select-none ${
            isAuth
              ? 'border-indigo-700/60 bg-indigo-950/80 hover:bg-indigo-900/90 text-indigo-100 hover:border-indigo-500 shadow-xs'
              : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:border-indigo-300 shadow-2xs'
          }`}
          title="Select Indian Regional Language (हिन्दी, தமிழ், తెలుగు, বাংলা, etc.)"
        >
          <span className="text-sm shrink-0">🇮🇳</span>
          <span className="font-bold text-indigo-700 dark:text-indigo-300">
            {languageMeta.nativeName}
          </span>
          <span className={`hidden lg:inline text-[11px] ${isAuth ? 'text-indigo-300' : 'text-slate-500'}`}>
            ({languageMeta.name})
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-200 shrink-0 ${
              isAuth ? 'text-indigo-400' : 'text-slate-400'
            } ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {/* Quick Voice Read Aloud Toggle Button */}
        <button
          type="button"
          onClick={handleReadAloudSummary}
          className={`p-1.5 rounded-lg border text-xs transition cursor-pointer shrink-0 ${
            isSpeaking
              ? 'bg-amber-500 border-amber-500 text-white animate-pulse'
              : isAuth
              ? 'border-slate-700 bg-slate-800/80 text-slate-300 hover:text-white hover:border-slate-600'
              : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-indigo-600 shadow-2xs'
          }`}
          title={isSpeaking ? t('stop_audio') : `${t('read_aloud')} in ${languageMeta.nativeName}`}
        >
          {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-indigo-600" />}
        </button>
      </div>

      {/* Dropdown Menu Popover */}
      {isOpen && (
        <div 
          className={`absolute right-0 mt-2 w-72 sm:w-80 rounded-xl shadow-2xl border z-50 overflow-hidden transform transition-all duration-150 origin-top-right ${
            isAuth
              ? 'bg-slate-900 border-slate-700 text-slate-100 shadow-indigo-950/50'
              : 'bg-white border-slate-200 text-slate-900 shadow-slate-900/15'
          }`}
        >
          {/* Dropdown Header */}
          <div className={`p-3 border-b ${isAuth ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50/90 border-slate-100'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold flex items-center gap-1.5">
                <Globe2 className="w-3.5 h-3.5 text-indigo-500" />
                <span>Select Regional Language</span>
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 font-semibold">
                14 Languages
              </span>
            </div>

            {/* Quick Search in Dropdown */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search language or state (e.g. Hindi, Tamil, Maharashtra)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-8 pr-7 py-1.5 text-xs rounded-lg border focus:outline-hidden focus:ring-1 focus:ring-indigo-500 ${
                  isAuth
                    ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-400'
                    : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400'
                }`}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          {/* Languages Scrollable Menu List */}
          <div className="max-h-64 sm:max-h-72 overflow-y-auto p-1.5 space-y-0.5">
            {filteredLanguages.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-400">
                No matching regional language found.
              </div>
            ) : (
              filteredLanguages.map((item) => {
                const isSelected = item.code === language;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => handleSelectLanguage(item.code)}
                    className={`w-full flex items-center justify-between px-3 py-2 text-left rounded-lg text-xs transition cursor-pointer group ${
                      isSelected
                        ? isAuth
                          ? 'bg-indigo-950/90 text-indigo-200 font-bold border border-indigo-700/50'
                          : 'bg-indigo-50 text-indigo-900 font-bold border border-indigo-200'
                        : isAuth
                        ? 'hover:bg-slate-800 text-slate-200'
                        : 'hover:bg-slate-50 text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-base shrink-0">{item.flagEmoji}</span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-sm tracking-tight leading-snug">
                            {item.nativeName}
                          </span>
                          <span className={`text-[11px] truncate ${isSelected ? 'text-indigo-600 dark:text-indigo-300 font-semibold' : 'text-slate-400'}`}>
                            ({item.name})
                          </span>
                        </div>
                        <p className={`text-[10px] truncate ${isAuth ? 'text-slate-400' : 'text-slate-500'}`}>
                          {item.region}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 ml-2">
                      {isSelected ? (
                        <div className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                      ) : (
                        <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                          isAuth ? 'bg-slate-800 text-slate-400 border-slate-700' : 'bg-slate-100 text-slate-500 border-slate-200'
                        }`}>
                          {item.script}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Dropdown Footer: Text Size Scaler for Indic Scripts */}
          <div className={`p-2.5 border-t flex items-center justify-between text-xs ${
            isAuth ? 'bg-slate-950 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-100 text-slate-600'
          }`}>
            <div className="flex items-center gap-1 text-[11px]">
              <Type className="w-3.5 h-3.5 text-indigo-500" />
              <span>Indic Font:</span>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setFontSize('normal')}
                className={`px-2 py-0.5 text-[10px] font-semibold rounded cursor-pointer transition ${
                  fontSize === 'normal' 
                    ? 'bg-indigo-600 text-white' 
                    : isAuth ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
                title="Normal Font Size"
              >
                Normal
              </button>
              <button
                type="button"
                onClick={() => setFontSize('large')}
                className={`px-2 py-0.5 text-[10px] font-bold rounded cursor-pointer transition ${
                  fontSize === 'large' 
                    ? 'bg-indigo-600 text-white' 
                    : isAuth ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
                title="Large Font Size (Recommended for complex scripts)"
              >
                A+
              </button>
              <button
                type="button"
                onClick={() => setFontSize('xl')}
                className={`px-2 py-0.5 text-[10px] font-extrabold rounded cursor-pointer transition ${
                  fontSize === 'xl' 
                    ? 'bg-indigo-600 text-white' 
                    : isAuth ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
                title="Extra Large Font Size"
              >
                A++
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
