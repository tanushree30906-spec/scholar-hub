import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, StudentProfile, IndianLanguageCode } from '../types';
import { optimizeImageBase64 } from '../utils/imageOptimizer';
import { downloadTextFile } from '../utils/helpers';
import { generateAcademicFallbackSolution } from '../utils/academicFallbackSolver';
import { useLanguage } from '../context/LanguageContext';
import { INDIAN_LANGUAGES, getLanguageMeta } from '../i18n/languages';
import { 
  Send, 
  Bot, 
  User, 
  Trash2, 
  Copy, 
  Check, 
  Sparkles, 
  Camera, 
  Image as ImageIcon, 
  X, 
  DownloadCloud, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  RefreshCw, 
  Languages, 
  AlertCircle,
  HelpCircle,
  BookOpen,
  ArrowRight,
  Globe2
} from 'lucide-react';

interface ChatBoxSectionProps {
  student: StudentProfile;
}

export const ChatBoxSection: React.FC<ChatBoxSectionProps> = ({ student }) => {
  const { language, setLanguage, languageMeta, t } = useLanguage();
  const [inputText, setInputText] = useState('');
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  const [attachedMimeType, setAttachedMimeType] = useState<string>('image/jpeg');
  const [isOptimizingImage, setIsOptimizingImage] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  
  // Camera Modal State
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Initial welcome message configured for student's course
  const initialWelcomeMessage: ChatMessage = {
    id: 'msg_welcome',
    sender: 'assistant',
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    modelUsed: 'gemini-3.1-flash-lite',
    language: 'english',
    text: `Hello **${student.name}**! 👋 Welcome to your **Gemini AI Academic Chatbox & Solver**.

I am calibrated for your enrolled stream: **${student.courseName}** at **${student.college}**.

You can:
1. 💬 **Type any question or doubt**: Mathematics, circuit analysis, thermodynamics, algorithms, physics, or exam derivations.
2. 📸 **Upload or snap a photo of any question**: Upload textbook problems, handwritten equations, exam questions, or past papers.
3. 🌐 **Switch language anytime**: Get explanations in **English**, **हिंदी (Hindi)**, or **Hinglish**.

Try typing a question below or attach a photo of your assignment!`,
    suggestions: [
      `Solve $f(x) = x(12 - 2x)^2$ maxima on $[0,6]$`,
      `Explain Thevenin Theorem with an example circuit`,
      `How does Carnot engine efficiency work?`,
      `Derive Time Complexity of QuickSort vs MergeSort`,
    ],
  };

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem(`janconnect_chat_${student.id}`) || localStorage.getItem(`campusdeck_chat_${student.id}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return [initialWelcomeMessage];
  });

  // Save conversation
  useEffect(() => {
    try {
      localStorage.setItem(`janconnect_chat_${student.id}`, JSON.stringify(messages));
    } catch {
      // ignore storage errors
    }
  }, [messages, student.id]);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Clean up speech synthesis & camera on unmount
  useEffect(() => {
    return () => {
      stopCamera();
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Clipboard Paste Support (Ctrl+V) for screenshots
  useEffect(() => {
    const handlePaste = async (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith('image/')) {
          const file = items[i].getAsFile();
          if (file) {
            setIsOptimizingImage(true);
            const reader = new FileReader();
            reader.onload = async (event) => {
              const rawData = event.target?.result as string;
              if (rawData) {
                const { optimizedBase64, mimeType } = await optimizeImageBase64(rawData);
                setAttachedImage(optimizedBase64);
                setAttachedMimeType(mimeType);
              }
              setIsOptimizingImage(false);
            };
            reader.readAsDataURL(file);
            break;
          }
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, []);

  // File Upload Handler
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsOptimizingImage(true);
    const reader = new FileReader();
    reader.onload = async (uploadEvent) => {
      const rawData = uploadEvent.target?.result as string;
      if (rawData) {
        const { optimizedBase64, mimeType } = await optimizeImageBase64(rawData);
        setAttachedImage(optimizedBase64);
        setAttachedMimeType(mimeType);
      }
      setIsOptimizingImage(false);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // Camera Management
  const startCamera = async () => {
    setCameraError(null);
    setIsCameraActive(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 } },
      });
      mediaStreamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
    } catch (err: any) {
      console.warn('Camera error:', err);
      setCameraError('Camera access unavailable or declined. Please choose "Upload Image" instead.');
    }
  };

  const stopCamera = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    setIsCameraActive(false);
    setCameraError(null);
  };

  const capturePhoto = async () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const rawData = canvas.toDataURL('image/jpeg', 0.85);
      setIsOptimizingImage(true);
      const { optimizedBase64, mimeType } = await optimizeImageBase64(rawData);
      setAttachedImage(optimizedBase64);
      setAttachedMimeType(mimeType);
      setIsOptimizingImage(false);
      stopCamera();
    }
  };

  // Send Message to Gemini Solver API
  const handleSendMessage = async (textOverride?: string) => {
    const textToSend = (textOverride !== undefined ? textOverride : inputText).trim();
    const imageToSend = attachedImage;
    const mimeToSend = attachedMimeType;

    if (!textToSend && !imageToSend) return;

    // Create user message
    const userMessage: ChatMessage = {
      id: `msg_u_${Date.now()}`,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: textToSend,
      image: imageToSend || undefined,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setAttachedImage(null);
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat-solve', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: textToSend,
          imageBase64: imageToSend,
          mimeType: mimeToSend,
          language: language,
          studentDetails: {
            name: student.name,
            courseName: student.courseName,
            college: student.college,
            cgpa: student.cgpa,
          },
          conversationHistory: messages.slice(-5).map((m) => ({
            sender: m.sender,
            text: m.text,
          })),
        }),
      });

      const data = await response.json();

      if (data && data.solution) {
        const assistantMessage: ChatMessage = {
          id: `msg_a_${Date.now()}`,
          sender: 'assistant',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          text: data.solution,
          modelUsed: data.modelUsed || 'gemini-3.1-flash-lite',
          language: data.language || language,
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        throw new Error(data.error || 'Unable to retrieve solution');
      }
    } catch (err: any) {
      console.warn('Network / API solve failed, activating On-Device Academic Solver:', err);
      try {
        const offlineSolution = generateAcademicFallbackSolution({
          questionContext: textToSend || 'academic mathematics physics engineering problem',
          language: language,
          studentName: student.name,
          courseName: student.courseName,
        });

        const fallbackMessage: ChatMessage = {
          id: `msg_offline_${Date.now()}`,
          sender: 'assistant',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          text: offlineSolution,
          modelUsed: 'JanConnect On-Device Academic Reasoning Engine (Offline Mode)',
          language: language,
        };
        setMessages((prev) => [...prev, fallbackMessage]);
      } catch (fallbackErr) {
        console.error('Offline solver error:', fallbackErr);
        const errorMessage: ChatMessage = {
          id: `msg_err_${Date.now()}`,
          sender: 'assistant',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          text: `### Academic Solution Notice\nWe could not connect to the remote server. Please ensure your prompt specifies your question clearly for the on-device solver.`,
          isError: true,
        };
        setMessages((prev) => [...prev, errorMessage]);
      }
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownloadSolution = (text: string) => {
    const filename = `JanConnect_Solution_${new Date().toISOString().slice(0, 10)}.md`;
    downloadTextFile(filename, text);
  };

  const handleToggleSpeech = (msgId: string, text: string) => {
    if (!('speechSynthesis' in window)) return;

    if (speakingId === msgId) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    setSpeakingId(msgId);

    // Strip markdown formatting for cleaner speech
    const cleanText = text
      .replace(/###/g, '')
      .replace(/\*\*/g, '')
      .replace(/\$/g, '')
      .replace(/\\frac/g, 'fraction of ')
      .replace(/\\times/g, 'times ')
      .replace(/\\implies/g, 'implies that ');

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    const meta = getLanguageMeta(language);
    utterance.lang = meta.speechCode;

    // Try finding matched voice for selected Indian regional language
    const voices = window.speechSynthesis.getVoices();
    const matchedVoice = voices.find(
      (v) => v.lang.startsWith(meta.speechCode) || v.lang.includes(meta.speechCode.split('-')[0])
    );
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);

    window.speechSynthesis.speak(utterance);
  };

  const handleClearChat = () => {
    if (window.confirm('Clear all conversation messages and start a fresh session?')) {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setSpeakingId(null);
      setMessages([initialWelcomeMessage]);
      localStorage.removeItem(`janconnect_chat_${student.id}`);
      localStorage.removeItem(`campusdeck_chat_${student.id}`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Language Controls */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-xs">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold text-slate-900">
                  AI Question Solver & Academic Chatbox
                </h1>
                <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-emerald-600" />
                  Gemini Powered
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Ask any question or upload a photo in any of India's 14 regional languages. Get instant collegiate-level derivations.
              </p>
            </div>
          </div>

          {/* Controls: Indian Regional Language Selector & Clear Chat */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="flex items-center bg-slate-100 rounded-lg p-1 border border-slate-200 text-xs font-medium">
              <label htmlFor="ai-chat-lang-select" className="text-slate-600 px-2 flex items-center gap-1 font-semibold cursor-pointer">
                <Globe2 className="w-3.5 h-3.5 text-indigo-600" /> Language:
              </label>
              <select
                id="ai-chat-lang-select"
                value={language}
                onChange={(e) => {
                  const val = e.target.value as IndianLanguageCode;
                  setLanguage(val);
                }}
                className="bg-white text-slate-900 font-bold px-2.5 py-1.5 rounded-md border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 text-xs cursor-pointer shadow-2xs hover:border-indigo-400"
                title="Select Indian Regional Language for AI Solver"
              >
                {INDIAN_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flagEmoji} {lang.nativeName} ({lang.name})
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleClearChat}
              className="px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-red-600 border border-slate-200 hover:border-red-200 rounded-lg bg-white hover:bg-red-50/50 transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Reset conversation"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{t('Clear')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs flex flex-col h-[650px] overflow-hidden">
        {/* Messages Stream */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 bg-slate-50/50">
          {messages.map((message) => {
            const isUser = message.sender === 'user';
            const isSpeakingCurrent = speakingId === message.id;

            return (
              <div
                key={message.id}
                className={`flex gap-3 sm:gap-4 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-xs mt-1">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div className={`max-w-[85%] sm:max-w-[78%] space-y-2`}>
                  {/* Message Bubble */}
                  <div
                    className={`p-4 rounded-2xl shadow-xs text-sm ${
                      isUser
                        ? 'bg-indigo-600 text-white rounded-tr-none'
                        : message.isError
                        ? 'bg-amber-50 text-slate-800 border border-amber-200 rounded-tl-none'
                        : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
                    }`}
                  >
                    {/* User Uploaded Image Preview in Bubble */}
                    {message.image && (
                      <div className="mb-3">
                        <div
                          onClick={() => setLightboxImage(message.image || null)}
                          className="relative group cursor-pointer inline-block rounded-lg overflow-hidden border border-white/20 max-w-[280px] max-h-[220px]"
                        >
                          <img
                            src={message.image}
                            alt="Question Problem Attachment"
                            className="object-cover w-full h-full rounded-lg"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 text-white text-xs font-semibold">
                            <Maximize2 className="w-3.5 h-3.5" />
                            <span>Click to Zoom</span>
                          </div>
                        </div>
                        <p className={`text-[11px] mt-1 ${isUser ? 'text-indigo-200' : 'text-slate-400'}`}>
                          📷 Attached Question Photo
                        </p>
                      </div>
                    )}

                    {/* Formatted Markdown Content */}
                    <div className="space-y-2 leading-relaxed whitespace-pre-line break-words">
                      {message.text}
                    </div>

                    {/* Metadata & Actions Footer for Assistant Responses */}
                    {!isUser && (
                      <div className="pt-3 mt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2 text-slate-400">
                          {message.modelUsed && (
                            <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold">
                              {message.modelUsed}
                            </span>
                          )}
                          <span className="text-[11px]">{message.timestamp}</span>
                        </div>

                        <div className="flex items-center gap-1">
                          {/* TTS Play/Pause */}
                          <button
                            type="button"
                            onClick={() => handleToggleSpeech(message.id, message.text)}
                            className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                              isSpeakingCurrent
                                ? 'bg-indigo-100 text-indigo-700'
                                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
                            }`}
                            title={isSpeakingCurrent ? 'Stop audio' : 'Listen to solution'}
                          >
                            {isSpeakingCurrent ? (
                              <VolumeX className="w-4 h-4 animate-pulse text-indigo-600" />
                            ) : (
                              <Volume2 className="w-4 h-4" />
                            )}
                          </button>

                          {/* Copy Solution */}
                          <button
                            type="button"
                            onClick={() => handleCopyText(message.id, message.text)}
                            className="p-1.5 rounded-md text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                            title="Copy full solution"
                          >
                            {copiedId === message.id ? (
                              <Check className="w-4 h-4 text-emerald-600" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>

                          {/* Download as Markdown */}
                          <button
                            type="button"
                            onClick={() => handleDownloadSolution(message.text)}
                            className="p-1.5 rounded-md text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                            title="Download solution (.md)"
                          >
                            <DownloadCloud className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Suggestions Chips */}
                  {message.suggestions && message.suggestions.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {message.suggestions.map((sug, i) => (
                        <button
                          key={i}
                          onClick={() => handleSendMessage(sug)}
                          className="px-2.5 py-1 text-xs bg-white hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border border-slate-200 hover:border-indigo-300 rounded-lg transition-all text-left flex items-center gap-1.5 shadow-2xs cursor-pointer"
                        >
                          <Sparkles className="w-3 h-3 text-indigo-500 shrink-0" />
                          <span className="truncate max-w-[260px]">{sug}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {isUser && (
                  <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-xs mt-1 text-xs font-bold uppercase">
                    {student.name.charAt(0)}
                  </div>
                )}
              </div>
            );
          })}

          {/* Typing / Solving Indicator */}
          {isTyping && (
            <div className="flex gap-3 items-start justify-start">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-xs mt-1">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-white border border-slate-200 p-4 rounded-2xl rounded-tl-none shadow-xs space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Gemini is reading question & calculating verified derivation...</span>
                </div>
                <div className="flex gap-1.5 items-center pl-1">
                  <div className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 rounded-full bg-indigo-600 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input Bar Area */}
        <div className="border-t border-slate-200 p-3 sm:p-4 bg-white space-y-3">
          {/* Active Attached Image Preview Banner */}
          {attachedImage && (
            <div className="flex items-center gap-3 p-2.5 rounded-lg bg-indigo-50/70 border border-indigo-200 text-xs">
              <img
                src={attachedImage}
                alt="Attached Preview"
                className="w-12 h-12 rounded object-cover border border-indigo-300 shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-indigo-900 truncate">
                  Question Photo Attached
                </p>
                <p className="text-slate-500 text-[11px] truncate">
                  Ready to send to Gemini. You can add a question note or press Send directly.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAttachedImage(null)}
                className="p-1 rounded-md text-slate-400 hover:text-red-600 hover:bg-white transition-colors cursor-pointer"
                title="Remove photo"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {isOptimizingImage && (
            <div className="text-xs text-indigo-600 flex items-center gap-2 pl-1 animate-pulse">
              <RefreshCw className="w-3 h-3 animate-spin" />
              <span>Optimizing image for fast upload...</span>
            </div>
          )}

          {/* Form and Input Elements */}
          <div className="flex items-end gap-2">
            {/* Hidden file input */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />

            {/* Upload Picture Button */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="p-2.5 rounded-xl border border-slate-200 hover:border-indigo-400 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/50 transition-colors shrink-0 cursor-pointer"
              title="Upload question photo (.png, .jpg, .webp)"
            >
              <ImageIcon className="w-5 h-5" />
            </button>

            {/* Camera Button */}
            <button
              type="button"
              onClick={startCamera}
              className="p-2.5 rounded-xl border border-slate-200 hover:border-indigo-400 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/50 transition-colors shrink-0 cursor-pointer"
              title="Snap photo with camera / webcam"
            >
              <Camera className="w-5 h-5" />
            </button>

            {/* Textarea Input */}
            <div className="flex-1 relative">
              <textarea
                ref={textareaRef}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={
                  attachedImage
                    ? t('Ask any academic question or formula...')
                    : `${t('Ask any academic question or formula...')} (${languageMeta.nativeName})`
                }
                rows={1}
                className="w-full resize-none rounded-xl border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 p-2.5 sm:p-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none max-h-32 transition-all leading-normal"
                style={{ minHeight: '44px' }}
              />
            </div>

            {/* Send Button */}
            <button
              type="button"
              onClick={() => handleSendMessage()}
              disabled={isTyping || (!inputText.trim() && !attachedImage)}
              className="p-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 text-white disabled:text-slate-400 transition-colors shrink-0 cursor-pointer disabled:cursor-not-allowed shadow-xs"
              title="Send to Gemini"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 px-1">
            <span className="flex items-center gap-1">
              💡 Tip: Press <kbd className="bg-slate-100 text-slate-600 px-1 py-0.5 rounded font-mono border border-slate-200">Enter</kbd> to send, <kbd className="bg-slate-100 text-slate-600 px-1 py-0.5 rounded font-mono border border-slate-200">Shift+Enter</kbd> for new line. You can also paste screenshots with <kbd className="bg-slate-100 text-slate-600 px-1 py-0.5 rounded font-mono border border-slate-200">Ctrl+V</kbd>.
            </span>
            <span className="text-slate-500 font-medium">
              Mode: {getLanguageMeta(language).nativeName} ({language.toUpperCase()})
            </span>
          </div>
        </div>
      </div>

      {/* Live Camera Modal */}
      {isCameraActive && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl space-y-4 p-5 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Camera className="w-5 h-5 text-emerald-400" />
                <h3 className="text-base font-bold">Snap Question Photo</h3>
              </div>
              <button
                type="button"
                onClick={stopCamera}
                className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {cameraError ? (
              <div className="p-4 rounded-xl bg-red-950/80 border border-red-800 text-red-200 text-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-red-300">
                  <AlertCircle className="w-4 h-4" /> Camera Access Notice
                </div>
                <p>{cameraError}</p>
                <button
                  type="button"
                  onClick={stopCamera}
                  className="px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-white font-medium cursor-pointer"
                >
                  Close & Use Upload Instead
                </button>
              </div>
            ) : (
              <div className="relative rounded-xl overflow-hidden bg-black aspect-4/3 flex items-center justify-center border border-slate-800">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={capturePhoto}
                    className="px-5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg flex items-center gap-2 cursor-pointer transition-all hover:scale-105"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Capture Photo</span>
                  </button>
                  <button
                    type="button"
                    onClick={stopCamera}
                    className="px-4 py-2.5 rounded-full bg-white/20 hover:bg-white/30 text-white font-medium text-sm cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Lightbox Modal for Full Image Inspection */}
      {lightboxImage && (
        <div 
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xs flex items-center justify-center p-4 cursor-zoom-out"
        >
          <div className="relative max-w-4xl max-h-[90vh]">
            <img
              src={lightboxImage}
              alt="Enlarged Question Problem"
              className="max-h-[85vh] max-w-full rounded-lg object-contain shadow-2xl"
            />
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-2 right-2 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
