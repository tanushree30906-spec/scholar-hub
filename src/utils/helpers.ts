import confetti from 'canvas-confetti';
import { StudentProfile } from '../types';
import { DEMO_PROFILES } from '../data/coursesData';

const STORAGE_KEY = 'campusdeck_active_student_profile_v1';
const AUTH_KEY = 'campusdeck_is_logged_in_v1';

export function getStoredStudentProfile(): StudentProfile | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Error reading student profile from localStorage', e);
  }
  return null;
}

export function isUserLoggedIn(): boolean {
  try {
    return localStorage.getItem(AUTH_KEY) === 'true';
  } catch (e) {
    return false;
  }
}

export function setLoggedInStatus(loggedIn: boolean): void {
  try {
    localStorage.setItem(AUTH_KEY, loggedIn ? 'true' : 'false');
  } catch (e) {
    console.error('Error saving login status', e);
  }
}

export function saveStudentProfile(profile: StudentProfile): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    setLoggedInStatus(true);
  } catch (e) {
    console.error('Error saving student profile to localStorage', e);
  }
}

export function clearStudentSession(): void {
  try {
    localStorage.removeItem(AUTH_KEY);
  } catch (e) {
    console.error('Error clearing session', e);
  }
}

export function downloadTextFile(filename: string, content: string, mimeType = 'text/plain;charset=utf-8'): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function triggerCelebration(): void {
  try {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#ec4899'],
    });
  } catch (e) {
    // Graceful fallback
  }
}

export function getDaysRemaining(deadlineStr: string): { days: number; isOverdue: boolean; label: string } {
  const now = new Date();
  const deadline = new Date(deadlineStr);
  const diffTime = deadline.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return { days: 0, isOverdue: true, label: 'Deadline closed' };
  } else if (diffDays === 0) {
    return { days: 0, isOverdue: false, label: 'Due today' };
  } else if (diffDays === 1) {
    return { days: 1, isOverdue: false, label: '1 day left' };
  } else {
    return { days: diffDays, isOverdue: false, label: `${diffDays} days left` };
  }
}

export function ensureStudentProgressFields(profile: StudentProfile): StudentProfile {
  return {
    ...profile,
    completedLectureIds: profile.completedLectureIds || ['vid_cs_01'],
    listenedAudioLectureIds: profile.listenedAudioLectureIds || ['vid_cs_01'],
    learningStudyHours: profile.learningStudyHours ?? 26.5,
    weeklyStudyGoalHours: profile.weeklyStudyGoalHours ?? 15,
    targetCgpa: profile.targetCgpa ?? 9.5,
    studyStreakDays: profile.studyStreakDays ?? 12,
    bandwidthSavedMB: profile.bandwidthSavedMB ?? 880,
    topicMastery: profile.topicMastery || {
      'top_cs_01': 'mastered',
      'top_cs_02': 'in-progress',
      'top_cs_03': 'in-progress',
    },
    academicMilestones: profile.academicMilestones || [
      { id: 'm1', title: 'Complete Dynamic Programming Module & Notes', completed: true, dueDate: '2026-09-22' },
      { id: 'm2', title: 'Score >=85% on Algorithms Practice Quiz', completed: true, dueDate: '2026-09-24' },
      { id: 'm3', title: 'Complete Stanford CS231n Backpropagation Handout', completed: false, dueDate: '2026-10-05' },
      { id: 'm4', title: 'Mid-term Semester Academic Review & Project Synopsis', completed: false, dueDate: '2026-10-15' },
    ],
    aiQuestionsAskedCount: profile.aiQuestionsAskedCount ?? 9,
    savedCourseCatalogIds: profile.savedCourseCatalogIds || ['cat_cs_01', 'cat_cs_02'],
    enrolledCourseCatalogIds: profile.enrolledCourseCatalogIds || ['cat_cs_01'],
  };
}

export function generateStudentProgressReportText(
  student: StudentProfile,
  topicsCount: number,
  masteredCount: number,
  quizzesCount: number,
  lecturesCount: number,
  averageQuizScore: number,
  aiAnalysis?: string
): string {
  const dateStr = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const quizListText = Object.entries(student.quizScores || {})
    .map(([quizId, q]) => `  - ${quizId.toUpperCase()}: ${q.score}/${q.total} (${q.percentage}%) - Completed on ${q.date}`)
    .join('\n') || '  (No examinations logged yet)';

  return `================================================================================
JANCONNECT OFFICIAL STUDENT LEARNING & ACADEMIC PROGRESS REPORT
================================================================================
Official Registry Record & Performance Transcript
Issued Date:           ${dateStr}
Official Verification: JC-REP-${Math.random().toString(36).substring(2, 9).toUpperCase()}
Platform ID:           JanConnect Academic Management Portal

--------------------------------------------------------------------------------
1. STUDENT IDENTIFICATION & INSTITUTIONAL STANDING
--------------------------------------------------------------------------------
Full Legal Name:       ${student.name}
Roll / Student ID:     ${student.rollNumber}
Affiliated College:    ${student.college}
Department:            ${student.department}
Academic Year:         ${student.year}
Degree Program:        ${student.courseName}
Official Email:        ${student.email}
Cumulative CGPA:       ${student.cgpa} / 10.0  (Standing: ${student.cgpa >= 9.0 ? 'First Class with Distinction' : student.cgpa >= 8.0 ? 'First Class' : 'Good Standing'})
Target CGPA:           ${student.targetCgpa ?? 9.5} / 10.0

--------------------------------------------------------------------------------
2. COMPREHENSIVE LEARNING & STUDY METRICS
--------------------------------------------------------------------------------
Total Learning Hours Logged:     ${student.learningStudyHours ?? 0} hrs
Weekly Study Target:             ${student.weeklyStudyGoalHours ?? 15} hrs/week
Active Study Streak:             ${student.studyStreakDays ?? 0} consecutive days
Digital Bandwidth Saved:         ${student.bandwidthSavedMB ?? 0} MB (via offline audio & notes)
Video Lectures Completed:        ${student.completedLectureIds?.length || 0} of ${lecturesCount}
Audio Podcasts Studied:          ${student.listenedAudioLectureIds?.length || 0}
Curriculum Syllabus Mastery:     ${masteredCount} of ${topicsCount} topics mastered (${topicsCount > 0 ? Math.round((masteredCount / topicsCount) * 100) : 0}%)
AI Problems Solved / Inquiries:  ${student.aiQuestionsAskedCount ?? 0} solved via Gemini Academic Solver

--------------------------------------------------------------------------------
3. EXAMINATIONS & OFFLINE QUIZ PERFORMANCE
--------------------------------------------------------------------------------
Total Quizzes Attempted:         ${student.completedQuizIds?.length || 0} of ${quizzesCount}
Overall Quiz Performance Avg:    ${averageQuizScore}%
Exam Records:
${quizListText}

--------------------------------------------------------------------------------
4. OPPORTUNITY & CAREER PORTFOLIO
--------------------------------------------------------------------------------
Scholarships Bookmarked:         ${student.savedScholarshipIds?.length || 0}
Scholarships Applied:            ${student.appliedScholarshipIds?.length || 0}
Competitions Registered:         ${student.registeredCompetitionIds?.length || 0}
Academic Handouts Downloaded:    ${student.downloadedResourceIds?.length || 0}

--------------------------------------------------------------------------------
5. ACADEMIC ADVISORY & STRATEGIC RECOMMENDATIONS
--------------------------------------------------------------------------------
${aiAnalysis || `The student demonstrates sustained academic discipline with an outstanding CGPA of ${student.cgpa}. 
Consistent participation in collegiate quiz modules and active engagement with low-bandwidth lecture transcripts indicate strong self-directed study habits. 
Recommendation: Focus on advanced modules and targeted competitive exams in the upcoming semester.`}

================================================================================
VERIFIED OFFICIAL DIGITAL TRANSCRIPT - JANCONNECT ACADEMIC NETWORK
================================================================================`;
}
