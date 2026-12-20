import React, { useState } from 'react';
import { StudentProfile, IndianLanguageCode } from '../types';
import { COURSES, DEMO_PROFILES } from '../data/coursesData';
import { INDIAN_LANGUAGES } from '../i18n/languages';
import { useLanguage } from '../context/LanguageContext';
import { X, Check, GraduationCap, Building2, BookOpen, Hash, Mail, Award, Users, Globe2 } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentStudent: StudentProfile;
  onSaveStudent: (updatedStudent: StudentProfile) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  currentStudent,
  onSaveStudent,
}) => {
  const { language, setLanguage } = useLanguage();
  const [mode, setMode] = useState<'edit' | 'quick-switch'>('edit');
  const [formData, setFormData] = useState({
    name: currentStudent.name,
    college: currentStudent.college,
    department: currentStudent.department,
    year: currentStudent.year,
    rollNumber: currentStudent.rollNumber,
    courseId: currentStudent.courseId,
    email: currentStudent.email,
    cgpa: currentStudent.cgpa.toString(),
    bio: currentStudent.bio || '',
    preferredLanguage: (currentStudent.preferredLanguage || language || 'en') as IndianLanguageCode,
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedCourse = COURSES.find((c) => c.id === formData.courseId) || COURSES[0];
    const updated: StudentProfile = {
      ...currentStudent,
      name: formData.name.trim() || 'Student User',
      college: formData.college.trim() || 'University Institute of Technology',
      department: formData.department.trim() || 'Department of Technical Studies',
      year: formData.year.trim() || '3rd Year (6th Semester)',
      rollNumber: formData.rollNumber.trim() || 'STD-2026-900',
      courseId: selectedCourse.id,
      courseName: selectedCourse.name,
      email: formData.email.trim() || 'student@university.edu',
      cgpa: parseFloat(formData.cgpa) || 8.5,
      bio: formData.bio.trim(),
      preferredLanguage: formData.preferredLanguage,
    };
    setLanguage(formData.preferredLanguage);
    onSaveStudent(updated);
    onClose();
  };

  const handleSelectDemoProfile = (demo: StudentProfile) => {
    const demoLang = demo.preferredLanguage || language || 'en';
    onSaveStudent({
      ...demo,
      preferredLanguage: demoLang,
    });
    setLanguage(demoLang);
    setFormData({
      name: demo.name,
      college: demo.college,
      department: demo.department,
      year: demo.year,
      rollNumber: demo.rollNumber,
      courseId: demo.courseId,
      email: demo.email,
      cgpa: demo.cgpa.toString(),
      bio: demo.bio || '',
      preferredLanguage: demoLang,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden my-8">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50/70">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Student Account & Credentials</h2>
            <p className="text-xs text-slate-500">
              Manage your academic credentials or switch course streams
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab mode switcher */}
        <div className="px-6 pt-4 border-b border-slate-100 flex gap-2">
          <button
            onClick={() => setMode('edit')}
            className={`pb-2 text-xs font-semibold cursor-pointer border-b-2 transition-colors ${
              mode === 'edit'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Edit Credentials Form
          </button>
          <button
            onClick={() => setMode('quick-switch')}
            className={`pb-2 text-xs font-semibold cursor-pointer border-b-2 transition-colors ${
              mode === 'quick-switch'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Quick Switch Demo Profiles ({DEMO_PROFILES.length})
          </button>
        </div>

        {mode === 'quick-switch' ? (
          <div className="p-6 space-y-3 max-h-[60vh] overflow-y-auto">
            <p className="text-xs text-slate-500 mb-2">
              Select any pre-configured student profile to see how scholarships, competitions, quizzes, and downloads change dynamically based on their course:
            </p>
            {DEMO_PROFILES.map((demo) => {
              const isCurrent = currentStudent.id === demo.id;
              const course = COURSES.find((c) => c.id === demo.courseId);
              return (
                <div
                  key={demo.id}
                  onClick={() => handleSelectDemoProfile(demo)}
                  className={`p-4 rounded-lg border transition-all cursor-pointer flex items-center justify-between ${
                    isCurrent
                      ? 'border-indigo-500 bg-indigo-50/40 shadow-xs'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">
                      {demo.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-slate-900">{demo.name}</span>
                        {isCurrent && (
                          <span className="text-[11px] font-medium text-indigo-700 bg-indigo-100 px-1.5 py-0.5 rounded">
                            Active
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600">{demo.college}</p>
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-1">
                        <span>{demo.courseName}</span>
                        <span>·</span>
                        <span>{demo.year}</span>
                        <span>·</span>
                        <span className="font-mono">CGPA: {demo.cgpa}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer transition-colors ${
                      isCurrent
                        ? 'bg-indigo-600 text-white'
                        : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {isCurrent ? 'Current' : 'Select'}
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
            {/* Student Full Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Student Full Name *
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>

            {/* College Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-slate-400" /> College / University Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.college}
                  onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                  placeholder="e.g. National Institute of Technology"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                  <GraduationCap className="w-3.5 h-3.5 text-slate-400" /> Department / School *
                </label>
                <input
                  type="text"
                  required
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  placeholder="e.g. Dept of Computer Science & Engineering"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Chosen Course Stream */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5 text-indigo-600" /> Course Chosen (Shapes tailored
                scholarships & competitions) *
              </label>
              <select
                value={formData.courseId}
                onChange={(e) => setFormData({ ...formData, courseId: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
              >
                {COURSES.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.name} ({course.shortCode})
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-slate-500 mt-1">
                {COURSES.find((c) => c.id === formData.courseId)?.description}
              </p>
            </div>

            {/* Academic Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                  <Hash className="w-3.5 h-3.5 text-slate-400" /> Roll Number / Student ID *
                </label>
                <input
                  type="text"
                  required
                  value={formData.rollNumber}
                  onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                  placeholder="e.g. CS2023-842"
                  className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Academic Year / Semester
                </label>
                <input
                  type="text"
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                  placeholder="e.g. 3rd Year (6th Sem)"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-slate-400" /> Cumulative GPA (0-10)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="10"
                  value={formData.cgpa}
                  onChange={(e) => setFormData({ ...formData, cgpa: e.target.value })}
                  placeholder="e.g. 9.15"
                  className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-slate-400" /> University Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="student@college.edu"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            {/* Preferred Indian Regional Language */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                <Globe2 className="w-3.5 h-3.5 text-indigo-600" /> Preferred Indian Regional Language (Accessibility & AI Tutor)
              </label>
              <select
                value={formData.preferredLanguage}
                onChange={(e) => setFormData({ ...formData, preferredLanguage: e.target.value as IndianLanguageCode })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
              >
                {INDIAN_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flagEmoji} {lang.nativeName} ({lang.name}) - {lang.region}
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-slate-500 mt-1">
                Sets your default language for interface navigation, audio lecture read-aloud, and AI exam problem solving.
              </p>
            </div>

            {/* Bio / Interests */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Academic Focus & Interests
              </label>
              <textarea
                rows={2}
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                placeholder="Brief summary of research interests, club involvement, or target industry..."
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            {/* Footer Buttons */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors cursor-pointer shadow-xs flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" /> Save Profile & Apply Course
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
