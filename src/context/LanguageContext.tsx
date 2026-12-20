import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { IndianLanguageCode } from '../types';
import { 
  INDIAN_LANGUAGES, 
  IndianLanguageMeta, 
  TranslationKey, 
  getLanguageMeta, 
  translate 
} from '../i18n/languages';

interface LanguageContextType {
  language: IndianLanguageCode;
  setLanguage: (lang: IndianLanguageCode) => void;
  languageMeta: IndianLanguageMeta;
  t: (key: TranslationKey | string, fallback?: string) => string;
  speakText: (text: string) => void;
  stopSpeaking: () => void;
  isSpeaking: boolean;
  fontSize: 'normal' | 'large' | 'xl';
  setFontSize: (size: 'normal' | 'large' | 'xl') => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_LANG_KEY = 'janconnect_user_language';
const STORAGE_FONT_KEY = 'janconnect_font_size';

export const LanguageProvider: React.FC<{ children: React.ReactNode; initialLanguage?: IndianLanguageCode }> = ({
  children,
  initialLanguage,
}) => {
  const [language, setLanguageState] = useState<IndianLanguageCode>(() => {
    if (initialLanguage) return initialLanguage;
    const stored = localStorage.getItem(STORAGE_LANG_KEY) as IndianLanguageCode;
    const validCodes = INDIAN_LANGUAGES.map((l) => l.code);
    if (stored && validCodes.includes(stored)) {
      return stored;
    }
    return 'en';
  });

  const [fontSize, setFontSizeState] = useState<'normal' | 'large' | 'xl'>(() => {
    const stored = localStorage.getItem(STORAGE_FONT_KEY) as 'normal' | 'large' | 'xl';
    return (stored === 'normal' || stored === 'large' || stored === 'xl') ? stored : 'normal';
  });

  const [isSpeaking, setIsSpeaking] = useState(false);

  const setLanguage = useCallback((newLang: IndianLanguageCode) => {
    setLanguageState(newLang);
    try {
      localStorage.setItem(STORAGE_LANG_KEY, newLang);
      // Dispatch custom event for cross-component sync
      window.dispatchEvent(new CustomEvent('janconnect-language-changed', { detail: newLang }));
    } catch {
      // storage unavailable
    }
  }, []);

  const setFontSize = useCallback((newSize: 'normal' | 'large' | 'xl') => {
    setFontSizeState(newSize);
    try {
      localStorage.setItem(STORAGE_FONT_KEY, newSize);
    } catch {
      // storage unavailable
    }
  }, []);

  const languageMeta = getLanguageMeta(language);

  // Sync document language attribute and text direction
  useEffect(() => {
    if (typeof document !== 'undefined') {
      const codeOnly = languageMeta.speechCode.split('-')[0] || 'en';
      document.documentElement.lang = codeOnly;
      document.documentElement.dir = language === 'ur' ? 'rtl' : 'ltr';
    }
  }, [language, languageMeta]);

  const t = useCallback(
    (key: TranslationKey | string, fallback?: string) => {
      return translate(language, key, fallback);
    },
    [language]
  );

  // Text-To-Speech with Indian voice selection
  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, []);

  const speakText = useCallback(
    (textToRead: string) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        return;
      }
      stopSpeaking();

      if (!textToRead.trim()) return;

      // Clean markdown tags, emojis, and code formatting for speech clarity
      const cleanText = textToRead
        .replace(/```[\s\S]*?```/g, '') // remove large code blocks
        .replace(/`([^`]+)`/g, '$1')
        .replace(/#+\s+/g, '')
        .replace(/[*_~[\]()]/g, ' ')
        .replace(/https?:\/\/\S+/g, '')
        .trim();

      if (!cleanText) return;

      const utterance = new SpeechSynthesisUtterance(cleanText.slice(0, 800)); // safe length
      utterance.lang = languageMeta.speechCode;
      utterance.rate = 0.95; // slightly relaxed pace for academic clarity

      // Try to find matching voice
      const voices = window.speechSynthesis.getVoices();
      const match = voices.find(
        (v) => v.lang.startsWith(languageMeta.speechCode) || v.lang.includes(languageMeta.speechCode.split('-')[0])
      );
      if (match) {
        utterance.voice = match;
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    },
    [languageMeta, stopSpeaking]
  );

  // Stop speech when language switches or component unmounts
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [language]);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        languageMeta,
        t,
        speakText,
        stopSpeaking,
        isSpeaking,
        fontSize,
        setFontSize,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
