import React, { useState, useEffect } from 'react';
import { QuizModule, StudentProfile } from '../types';
import { QUIZ_MODULES } from '../data/quizzesData';
import { downloadTextFile, triggerCelebration } from '../utils/helpers';
import { 
  FileCheck2, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  DownloadCloud, 
  RotateCcw, 
  Play, 
  Pause, 
  WifiOff, 
  Award,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

interface OfflineQuizzesSectionProps {
  student: StudentProfile;
  onUpdateStudent: (updated: StudentProfile) => void;
}

export const OfflineQuizzesSection: React.FC<OfflineQuizzesSectionProps> = ({
  student,
  onUpdateStudent,
}) => {
  // Available quizzes matching the student's chosen course
  const availableQuizzes = QUIZ_MODULES.filter((q) => q.courseId === student.courseId);

  const [activeQuiz, setActiveQuiz] = useState<QuizModule | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState(0);
  const [isTimerPaused, setIsTimerPaused] = useState(false);

  // Timer countdown hook
  useEffect(() => {
    if (!activeQuiz || quizSubmitted || isTimerPaused || secondsRemaining <= 0) return;

    const interval = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleSubmitQuiz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [activeQuiz, quizSubmitted, isTimerPaused, secondsRemaining]);

  const handleStartQuiz = (quiz: QuizModule) => {
    setActiveQuiz(quiz);
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setQuizSubmitted(false);
    setSecondsRemaining(quiz.durationMinutes * 60);
    setIsTimerPaused(false);
  };

  const handleSelectOption = (qIndex: number, optionIndex: number) => {
    if (quizSubmitted) return;
    setSelectedAnswers({
      ...selectedAnswers,
      [qIndex]: optionIndex,
    });
  };

  const calculateScore = () => {
    if (!activeQuiz) return { correct: 0, total: 0, percentage: 0 };
    let correct = 0;
    activeQuiz.questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) {
        correct++;
      }
    });
    const total = activeQuiz.questions.length;
    const percentage = Math.round((correct / total) * 100);
    return { correct, total, percentage };
  };

  const handleSubmitQuiz = () => {
    if (!activeQuiz) return;
    setQuizSubmitted(true);
    const { correct, total, percentage } = calculateScore();

    if (percentage >= 70) {
      triggerCelebration();
    }

    // Record score in student profile
    const updatedCompleted = student.completedQuizIds.includes(activeQuiz.id)
      ? student.completedQuizIds
      : [...student.completedQuizIds, activeQuiz.id];

    onUpdateStudent({
      ...student,
      completedQuizIds: updatedCompleted,
      quizScores: {
        ...student.quizScores,
        [activeQuiz.id]: {
          score: correct,
          total,
          percentage,
          date: new Date().toISOString().split('T')[0],
        },
      },
    });
  };

  const handleDownloadQuizResult = () => {
    if (!activeQuiz) return;
    const { correct, total, percentage } = calculateScore();
    let report = `========================================================================
JANCONNECT OFFLINE QUIZ PERFORMANCE TRANSCRIPT
========================================================================
Student Name:    ${student.name}
Roll Number:     ${student.rollNumber}
College:         ${student.college}
Course Stream:   ${student.courseName}
Quiz Title:      ${activeQuiz.title}
Topic Area:      ${activeQuiz.topic}
Final Score:     ${correct} / ${total} (${percentage}%)
Performance:     ${percentage >= 80 ? 'Distinction' : percentage >= 50 ? 'Passed' : 'Needs Review'}
Completed Date:  ${new Date().toLocaleString()}
========================================================================

DETAILED QUESTIONS, ANSWERS & CONCEPTUAL EXPLANATIONS:
`;

    activeQuiz.questions.forEach((q, idx) => {
      const studentAnsIdx = selectedAnswers[idx];
      const isCorrect = studentAnsIdx === q.correctIndex;
      report += `\n[Q${idx + 1}] ${q.question}\n`;
      q.options.forEach((opt, optIdx) => {
        const mark = optIdx === q.correctIndex ? '(CORRECT KEY)' : '';
        const userMark = optIdx === studentAnsIdx ? '<-- YOUR ANSWER' : '';
        report += `   ${String.fromCharCode(65 + optIdx)}. ${opt} ${mark} ${userMark}\n`;
      });
      report += `Result: ${isCorrect ? 'CORRECT (+1)' : 'INCORRECT (0)'}\n`;
      report += `Explanation: ${q.explanation}\n`;
      report += `------------------------------------------------------------------------\n`;
    });

    downloadTextFile(
      `${student.name.replace(/\s+/g, '_')}_${activeQuiz.id}_Result.txt`,
      report
    );
  };

  const handleDownloadOfflineQuizPack = () => {
    let pack = `========================================================================
JANCONNECT OFFLINE STUDY & PRACTICE TEST PACKET
Field of Study: ${student.courseName}
Prepared for:   ${student.name} (${student.college})
Offline Status: Verified local printable packet (Zero internet required)
========================================================================
`;

    availableQuizzes.forEach((quiz, qIdx) => {
      pack += `\nMODULE ${qIdx + 1}: ${quiz.title.toUpperCase()}\n`;
      pack += `Topic: ${quiz.topic} | Time Limit: ${quiz.durationMinutes} Minutes | Questions: ${quiz.questions.length}\n`;
      pack += `========================================================================\n`;

      quiz.questions.forEach((q, idx) => {
        pack += `\nQuestion ${idx + 1}: ${q.question}\n`;
        q.options.forEach((opt, optIdx) => {
          pack += `   [ ] ${String.fromCharCode(65 + optIdx)}) ${opt}\n`;
        });
      });

      pack += `\n--- ANSWER KEY & VERIFIED EXPLANATIONS (Module ${qIdx + 1}) ---\n`;
      quiz.questions.forEach((q, idx) => {
        pack += `Q${idx + 1} Correct: ${String.fromCharCode(65 + q.correctIndex)}) ${q.options[q.correctIndex]}\n`;
        pack += `Explanation: ${q.explanation}\n\n`;
      });
      pack += `\n------------------------------------------------------------------------\n`;
    });

    downloadTextFile(
      `${student.courseId.toUpperCase()}_Complete_Offline_Quiz_Pack.txt`,
      pack
    );
  };

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {/* Offline Banner */}
      <div className="bg-emerald-900/90 text-white rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-800/80 flex items-center justify-center text-emerald-200 shrink-0">
            <WifiOff className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm">Offline Testing Engine Active</span>
              <span className="text-[10px] bg-emerald-700 text-emerald-100 px-2 py-0.5 rounded font-mono">
                100% Client-Side
              </span>
            </div>
            <p className="text-xs text-emerald-200">
              All question modules, timers, and explanations operate locally in your browser with zero network latency.
            </p>
          </div>
        </div>

        <button
          onClick={handleDownloadOfflineQuizPack}
          className="px-3.5 py-1.5 text-xs font-semibold bg-white text-emerald-950 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer shrink-0 flex items-center gap-1.5 shadow-xs"
        >
          <DownloadCloud className="w-4 h-4" /> Download Printable Quiz Pack (.txt)
        </button>
      </div>

      {/* If Active Quiz is ongoing or in review */}
      {activeQuiz ? (
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          {/* Quiz Header Bar */}
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold text-indigo-600 block">
                {activeQuiz.topic}
              </span>
              <h3 className="text-base font-bold text-slate-900">{activeQuiz.title}</h3>
            </div>

            <div className="flex items-center gap-3">
              {!quizSubmitted && (
                <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                  <Clock className="w-4 h-4 text-slate-500" />
                  <span className="font-mono text-sm font-bold text-slate-800 tabular-nums">
                    {formatTimer(secondsRemaining)}
                  </span>
                  <button
                    onClick={() => setIsTimerPaused(!isTimerPaused)}
                    className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                    title={isTimerPaused ? 'Resume Timer' : 'Pause Timer'}
                  >
                    {isTimerPaused ? <Play className="w-3.5 h-3.5 text-emerald-600" /> : <Pause className="w-3.5 h-3.5" />}
                  </button>
                </div>
              )}

              <button
                onClick={() => setActiveQuiz(null)}
                className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 bg-white rounded-lg cursor-pointer"
              >
                Exit Quiz
              </button>
            </div>
          </div>

          {/* Quiz Body */}
          {!quizSubmitted ? (
            <div className="p-6 space-y-6">
              {/* Question Navigation Tracker */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-xs font-semibold text-slate-600">
                  Question {currentQuestionIndex + 1} of {activeQuiz.questions.length}
                </span>

                <div className="flex items-center gap-1.5">
                  {activeQuiz.questions.map((_, idx) => {
                    const isAnswered = selectedAnswers[idx] !== undefined;
                    const isCurrent = currentQuestionIndex === idx;
                    return (
                      <button
                        key={idx}
                        onClick={() => setCurrentQuestionIndex(idx)}
                        className={`w-7 h-7 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                          isCurrent
                            ? 'bg-indigo-600 text-white font-bold'
                            : isAnswered
                            ? 'bg-indigo-100 text-indigo-800'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Current Question Block */}
              {(() => {
                const q = activeQuiz.questions[currentQuestionIndex];
                const selectedOption = selectedAnswers[currentQuestionIndex];

                return (
                  <div className="space-y-4">
                    <h4 className="text-base font-semibold text-slate-900 leading-snug">
                      {q.question}
                    </h4>

                    <div className="space-y-2 pt-2">
                      {q.options.map((opt, optIdx) => {
                        const isChosen = selectedOption === optIdx;
                        return (
                          <div
                            key={optIdx}
                            onClick={() => handleSelectOption(currentQuestionIndex, optIdx)}
                            className={`p-3.5 rounded-lg border transition-all cursor-pointer flex items-center gap-3 ${
                              isChosen
                                ? 'border-indigo-600 bg-indigo-50/50 shadow-xs ring-1 ring-indigo-600'
                                : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                            }`}
                          >
                            <div
                              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                                isChosen
                                  ? 'bg-indigo-600 text-white'
                                  : 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {String.fromCharCode(65 + optIdx)}
                            </div>
                            <span className="text-xs sm:text-sm text-slate-800">{opt}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              {/* Quiz Navigation Buttons */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  disabled={currentQuestionIndex === 0}
                  onClick={() => setCurrentQuestionIndex((prev) => prev - 1)}
                  className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" /> Previous
                </button>

                <div className="flex items-center gap-2">
                  {currentQuestionIndex < activeQuiz.questions.length - 1 ? (
                    <button
                      onClick={() => setCurrentQuestionIndex((prev) => prev + 1)}
                      className="px-4 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer flex items-center gap-1"
                    >
                      Next Question <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmitQuiz}
                      className="px-5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg cursor-pointer shadow-xs flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-4 h-4" /> Complete & Review Exam
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* Results Screen & Solution Review */
            <div className="p-6 space-y-6">
              {(() => {
                const { correct, total, percentage } = calculateScore();
                return (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 text-center space-y-3">
                    <div className="w-14 h-14 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xl font-bold mx-auto shadow-md">
                      {percentage}%
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-900">
                        {percentage >= 80 ? 'Distinction! Superb Work' : percentage >= 50 ? 'Well Done! Passed' : 'Review Fundamentals'}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        You scored {correct} out of {total} questions correctly ({percentage}%) on {activeQuiz.title}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      <button
                        onClick={handleDownloadQuizResult}
                        className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors cursor-pointer shadow-xs flex items-center gap-1.5"
                      >
                        <DownloadCloud className="w-3.5 h-3.5" /> Download Full Solution Transcript (.txt)
                      </button>
                      <button
                        onClick={() => handleStartQuiz(activeQuiz)}
                        className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Retake Practice Exam
                      </button>
                    </div>
                  </div>
                );
              })()}

              {/* Detailed Question Review */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <span>Detailed Answer Key & Conceptual Explanations</span>
                </h4>

                <div className="space-y-4">
                  {activeQuiz.questions.map((q, qIdx) => {
                    const studentAns = selectedAnswers[qIdx];
                    const isCorrect = studentAns === q.correctIndex;

                    return (
                      <div
                        key={q.id}
                        className={`p-4 rounded-lg border text-xs space-y-2.5 ${
                          isCorrect ? 'border-emerald-200 bg-emerald-50/20' : 'border-rose-200 bg-rose-50/20'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span className="font-semibold text-slate-900 text-sm">
                            {qIdx + 1}. {q.question}
                          </span>
                          {isCorrect ? (
                            <span className="text-emerald-700 font-bold flex items-center gap-1 shrink-0">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Correct
                            </span>
                          ) : (
                            <span className="text-rose-700 font-bold flex items-center gap-1 shrink-0">
                              <XCircle className="w-4 h-4 text-rose-600" /> Incorrect
                            </span>
                          )}
                        </div>

                        <div className="space-y-1">
                          {q.options.map((opt, optIdx) => {
                            const isKey = optIdx === q.correctIndex;
                            const isUserChoice = optIdx === studentAns;

                            return (
                              <div
                                key={optIdx}
                                className={`px-2.5 py-1.5 rounded flex items-center justify-between text-xs ${
                                  isKey
                                    ? 'bg-emerald-100/70 text-emerald-900 font-medium'
                                    : isUserChoice
                                    ? 'bg-rose-100/70 text-rose-900 line-through'
                                    : 'text-slate-600'
                                }`}
                              >
                                <span>
                                  {String.fromCharCode(65 + optIdx)}. {opt}
                                </span>
                                {isKey && <span className="text-[10px] font-bold text-emerald-800">Correct Answer</span>}
                                {isUserChoice && !isKey && <span className="text-[10px] font-bold text-rose-800">Your Pick</span>}
                              </div>
                            );
                          })}
                        </div>

                        <div className="p-2.5 bg-white/80 rounded border border-slate-200 text-slate-700 text-xs">
                          <span className="font-semibold text-slate-900 block mb-0.5">Explanation:</span>
                          {q.explanation}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Quiz Catalog Grid */
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">
              Offline Quizzes for {student.courseName}
            </h3>
            <span className="text-xs text-slate-500">
              {availableQuizzes.length} specialized modules available
            </span>
          </div>

          {availableQuizzes.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
              <FileCheck2 className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <h4 className="text-sm font-semibold text-slate-800">No quizzes for this course yet</h4>
              <p className="text-xs text-slate-500 mt-1">
                Select another course or download the general offline pack.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {availableQuizzes.map((quiz) => {
                const pastResult = student.quizScores[quiz.id];

                return (
                  <div
                    key={quiz.id}
                    className="bg-white rounded-xl border border-slate-200 hover:border-slate-300 p-5 shadow-xs flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-semibold text-indigo-600">{quiz.topic}</span>
                        <span className="font-mono">{quiz.difficulty}</span>
                      </div>

                      <h4 className="text-base font-bold text-slate-900 leading-snug">
                        {quiz.title}
                      </h4>

                      <div className="flex items-center gap-3 text-xs text-slate-500 pt-1">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" /> {quiz.durationMinutes} Mins
                        </span>
                        <span>·</span>
                        <span>{quiz.questionsCount} Multiple Choice Questions</span>
                      </div>

                      {pastResult && (
                        <div className="p-2 bg-indigo-50/60 rounded-md border border-indigo-100 flex items-center justify-between text-xs">
                          <span className="text-indigo-900 font-medium">Previous Attempt Score:</span>
                          <span className="font-bold font-mono text-indigo-700">
                            {pastResult.score}/{pastResult.total} ({pastResult.percentage}%)
                          </span>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => handleStartQuiz(quiz)}
                      className="w-full py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer shadow-xs flex items-center justify-center gap-1.5"
                    >
                      <Play className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      {pastResult ? 'Retake Offline Quiz' : 'Start Offline Practice Exam'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
