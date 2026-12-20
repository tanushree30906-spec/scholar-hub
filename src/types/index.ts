export type IndianLanguageCode = 
  | 'en'
  | 'hi'
  | 'hinglish'
  | 'ta'
  | 'te'
  | 'bn'
  | 'mr'
  | 'gu'
  | 'kn'
  | 'ml'
  | 'pa'
  | 'or'
  | 'as'
  | 'ur';

export interface StudentProfile {
  id: string;
  name: string;
  college: string;
  department: string;
  year: string;
  rollNumber: string;
  courseId: string;
  courseName: string;
  email: string;
  cgpa: number;
  avatarSeed: string;
  bio?: string;
  joinedDate: string;
  savedScholarshipIds: string[];
  appliedScholarshipIds: string[];
  registeredCompetitionIds: string[];
  completedQuizIds: string[];
  quizScores: Record<string, { score: number; total: number; percentage: number; date: string }>;
  downloadedResourceIds: string[];
  // Enhanced Learning & Progress Tracking Fields
  completedLectureIds?: string[];
  listenedAudioLectureIds?: string[];
  learningStudyHours?: number;
  weeklyStudyGoalHours?: number;
  targetCgpa?: number;
  studyStreakDays?: number;
  bandwidthSavedMB?: number;
  topicMastery?: Record<string, 'to-study' | 'in-progress' | 'mastered'>;
  academicMilestones?: { id: string; title: string; completed: boolean; dueDate?: string }[];
  aiQuestionsAskedCount?: number;
  savedCourseCatalogIds?: string[];
  enrolledCourseCatalogIds?: string[];
  preferredLanguage?: IndianLanguageCode;
}

export interface CourseCatalogItem {
  id: string;
  courseId: string; // 'cs' | 'ece' | 'mech' | 'biotech' | 'business' | 'civil' | 'all'
  title: string;
  provider: 'NPTEL / SWAYAM' | 'Coursera' | 'edX' | 'MIT OpenCourseWare' | 'Stanford Online' | 'Udemy' | 'Harvard Online' | 'Google Career Certificates';
  instructor: string;
  institution: string;
  isFree: boolean;
  priceDisplay: string; // e.g., "100% Free / Govt. SWAYAM" or "₹1,299 (Student Discount)"
  originalPrice?: string; // e.g., "₹4,999"
  rating: number; // e.g., 4.9
  reviewCount: number; // e.g., 18450
  enrolledStudents: number; // e.g., 48200
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  durationWeeks: number; // e.g., 12
  weeklyEffortHours: number; // e.g., 4
  certificateOffered: boolean;
  syllabusAlignmentPercentage: number; // e.g., 96 (matches student's college syllabus)
  description: string;
  modules: {
    title: string;
    duration: string;
    topics: string[];
  }[];
  prerequisites: string[];
  skillsLearned: string[];
  enrollmentUrl: string;
  // Internet-saving compression attributes:
  estimatedStreamingDataMB: number; // e.g. 1800 MB (1.8 GB streaming cost)
  compressedPdfSizeKB: number; // e.g. 120 KB
  compressedAudioSizeMB: number; // e.g. 4.2 MB
  audioDurationMinutes: number; // e.g. 18
  compressedAudioNarrative: string; // Spoken audio lecture script
  condensedNotesText: string; // Markdown study notes, formulas, equations, and practice questions
}

export interface CurriculumTopic {
  id: string;
  courseId: string;
  title: string;
  moduleName: string;
  estimatedHours: number;
  difficulty: 'Foundational' | 'Intermediate' | 'Advanced';
  keyConcepts: string[];
  quizId?: string;
  lectureId?: string;
}

export interface LearningProgressSummary {
  overallPercentage: number;
  totalStudyHours: number;
  weeklyGoalHours: number;
  quizzesAttempted: number;
  quizzesTotal: number;
  averageQuizScore: number;
  lecturesCompleted: number;
  lecturesTotal: number;
  topicsMastered: number;
  topicsTotal: number;
  streakDays: number;
  bandwidthSavedMB: number;
}

export interface Course {
  id: string;
  name: string;
  shortCode: string;
  description: string;
  category: string;
  accentColor: string;
  stats: {
    activeScholarships: number;
    activeCompetitions: number;
    availableQuizzes: number;
    downloadResources: number;
  };
}

export interface Scholarship {
  id: string;
  title: string;
  provider: string;
  amount: string;
  deadline: string;
  courseIds: string[]; // ['cs', 'ece', etc.] or ['all']
  minCgpa: number;
  eligibility: string[];
  description: string;
  awardType: 'Merit-Based' | 'Need-Based' | 'Innovation & Research' | 'Diversity STEM';
  requiredDocuments: string[];
  applicationUrl: string;
  location: string;
}

export interface Competition {
  id: string;
  title: string;
  organizer: string;
  prizePool: string;
  deadline: string;
  courseIds: string[];
  teamSize: string;
  mode: 'Online' | 'Offline / On-Campus' | 'Hybrid';
  category: 'Hackathon' | 'Design Challenge' | 'Case Competition' | 'Research Symposium' | 'Robotics Cup';
  description: string;
  stages: string[];
  perks: string[];
  registrationUrl: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizModule {
  id: string;
  courseId: string;
  title: string;
  topic: string;
  durationMinutes: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  questionsCount: number;
  questions: QuizQuestion[];
}

export interface DownloadResource {
  id: string;
  title: string;
  courseId: string;
  category: 'YouTube Lecture Notes' | 'YouTube Audio Pod' | 'Syllabus & Notes' | 'Formula Cheat Sheet' | 'Past Exam Papers' | 'Templates & SOPs' | 'Project Blueprint';
  fileType: 'PDF' | 'MD' | 'TXT' | 'JSON' | 'MP3 Script';
  size: string;
  downloadCount: number;
  description: string;
  youtubeId?: string;
  youtubeUrl?: string;
  videoDuration?: string;
  instructor?: string;
  institution?: string;
  generateContent: (student: StudentProfile) => string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  timestamp: string;
  text: string;
  image?: string;
  modelUsed?: string;
  language?: IndianLanguageCode | string;
  suggestions?: string[];
  isError?: boolean;
}

export interface VideoLecture {
  id: string;
  courseId: string;
  title: string;
  topic: string;
  instructor: string;
  institution: string;
  duration: string;
  youtubeId: string;
  youtubeUrl: string;
  videoSizeEstimate: string; // e.g., "450 MB (1080p)"
  compressedAudioSize: string; // e.g., "14 MB (MP3 64kbps)"
  pdfNotesSize: string; // e.g., "2.4 MB (Illustrated Handout)"
  description: string;
  keyTimestamps: { time: string; topic: string }[];
  lectureSummaryNotes: string; // Complete lecture summary and markdown transcript
  audioSynthesisScript: string; // Audio lecture text/script
}

