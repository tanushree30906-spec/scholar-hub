import React, { useState } from 'react';
import { Scholarship, StudentProfile } from '../types';
import { SCHOLARSHIPS } from '../data/scholarshipsData';
import { COURSES } from '../data/coursesData';
import { getDaysRemaining } from '../utils/helpers';
import { 
  Award, 
  Bookmark, 
  BookmarkCheck, 
  Calendar, 
  ExternalLink, 
  Search, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  X, 
  Send,
  Building,
  DollarSign,
  GraduationCap,
  Sparkles,
  Layers,
  Filter
} from 'lucide-react';

interface ScholarshipsSectionProps {
  student: StudentProfile;
  onUpdateStudent: (updated: StudentProfile) => void;
}

export const ScholarshipsSection: React.FC<ScholarshipsSectionProps> = ({
  student,
  onUpdateStudent,
}) => {
  const [streamFilter, setStreamFilter] = useState<string>('my-course');
  const [filterMode, setFilterMode] = useState<'all' | 'high-value' | 'closing-soon' | 'saved' | 'applied'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedScholarship, setSelectedScholarship] = useState<Scholarship | null>(null);
  const [applicationModalOpen, setApplicationModalOpen] = useState(false);
  const [statementText, setStatementText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter scholarships based on stream and user preferences
  const courseMatchingScholarships = SCHOLARSHIPS.filter((s) => {
    // Stream matching
    if (streamFilter === 'my-course') {
      const matchesStudent = s.courseIds.includes(student.courseId) || s.courseIds.includes('all');
      if (!matchesStudent) return false;
    } else if (streamFilter !== 'all-streams') {
      const matchesSelected = s.courseIds.includes(streamFilter) || s.courseIds.includes('all');
      if (!matchesSelected) return false;
    }

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const inTitle = s.title.toLowerCase().includes(q);
      const inProvider = s.provider.toLowerCase().includes(q);
      const inDesc = s.description.toLowerCase().includes(q);
      const inLocation = s.location.toLowerCase().includes(q);
      if (!inTitle && !inProvider && !inDesc && !inLocation) return false;
    }

    // Tab mode filter
    if (filterMode === 'saved') {
      return student.savedScholarshipIds.includes(s.id);
    }
    if (filterMode === 'applied') {
      return student.appliedScholarshipIds.includes(s.id);
    }
    if (filterMode === 'closing-soon') {
      const { days, isOverdue } = getDaysRemaining(s.deadline);
      return !isOverdue && days <= 60;
    }
    if (filterMode === 'high-value') {
      return s.amount.includes('₹2,00,000') || s.amount.includes('₹3,00,000') || s.amount.includes('₹5,00,000') || s.amount.includes('$10,000') || s.amount.includes('100%');
    }
    return true;
  });

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const isSaved = student.savedScholarshipIds.includes(id);
    const updatedSaved = isSaved
      ? student.savedScholarshipIds.filter((item) => item !== id)
      : [...student.savedScholarshipIds, id];

    onUpdateStudent({
      ...student,
      savedScholarshipIds: updatedSaved,
    });
  };

  const handleOpenApplyModal = (scholarship: Scholarship) => {
    setSelectedScholarship(scholarship);
    setStatementText(
      `To the Selection Committee at ${scholarship.provider},\n\nAs a dedicated undergraduate in ${student.courseName} at ${student.college} maintaining a cumulative CGPA of ${student.cgpa}/10.0, I am applying for the ${scholarship.title}. My academic focus is centered on rigorous technical problem-solving and developing sustainable technological solutions. Receiving this fellowship will directly enable me to fund specialized project components and continue academic research without financial constraints.`
    );
    setApplicationModalOpen(true);
  };

  const handleConfirmApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedScholarship) return;
    setIsSubmitting(true);

    setTimeout(() => {
      const alreadyApplied = student.appliedScholarshipIds.includes(selectedScholarship.id);
      const updatedApplied = alreadyApplied
        ? student.appliedScholarshipIds
        : [...student.appliedScholarshipIds, selectedScholarship.id];

      onUpdateStudent({
        ...student,
        appliedScholarshipIds: updatedApplied,
      });
      setIsSubmitting(false);
      setApplicationModalOpen(false);
    }, 500);
  };

  const streamOptions = [
    { id: 'my-course', label: `My Stream: ${student.courseName.split(' ')[0]}` },
    { id: 'all-streams', label: 'All Streams & Cross-Disciplinary' },
    { id: 'cs', label: 'Computer Science & AI' },
    { id: 'ece', label: 'Electronics & Comm.' },
    { id: 'mech', label: 'Mechanical & Mechatronics' },
    { id: 'biotech', label: 'Biotechnology' },
    { id: 'business', label: 'Business & Analytics' },
    { id: 'civil', label: 'Civil & Urban' },
  ];

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-indigo-600" />
            <span>Real Course Scholarships & Fellowships</span>
            <span className="text-xs font-normal text-slate-500">
              ({courseMatchingScholarships.length} opportunities available)
            </span>
          </h2>
          <p className="text-xs text-slate-500">
            Authentic government schemes, corporate foundations, and premier institutional grants aligned with your curriculum
          </p>
        </div>

        {/* Search input */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search grants or providers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Stream Selector Filter Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-3 shadow-2xs space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-indigo-600" />
            <span>Curriculum Stream Filter:</span>
          </span>
          <span className="text-[11px] text-slate-500">
            Enrolled as: <strong className="text-indigo-600 font-semibold">{student.courseName}</strong>
          </span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {streamOptions.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setStreamFilter(opt.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-all cursor-pointer ${
                streamFilter === opt.id
                  ? 'bg-indigo-600 text-white shadow-xs font-semibold ring-1 ring-indigo-600'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Tabs (Interactive buttons) */}
      <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-lg overflow-x-auto no-scrollbar">
        <button
          onClick={() => setFilterMode('all')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
            filterMode === 'all'
              ? 'bg-white text-slate-900 shadow-xs font-semibold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          All Opportunities ({courseMatchingScholarships.length})
        </button>
        <button
          onClick={() => setFilterMode('high-value')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
            filterMode === 'high-value'
              ? 'bg-white text-slate-900 shadow-xs font-semibold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          High-Value Grants (₹2L+ / $5K+)
        </button>
        <button
          onClick={() => setFilterMode('closing-soon')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
            filterMode === 'closing-soon'
              ? 'bg-white text-slate-900 shadow-xs font-semibold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Closing Soon
        </button>
        <button
          onClick={() => setFilterMode('saved')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
            filterMode === 'saved'
              ? 'bg-white text-slate-900 shadow-xs font-semibold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Bookmarked ({student.savedScholarshipIds.length})
        </button>
        <button
          onClick={() => setFilterMode('applied')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
            filterMode === 'applied'
              ? 'bg-white text-slate-900 shadow-xs font-semibold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Applied ({student.appliedScholarshipIds.length})
        </button>
      </div>

      {/* Scholarship Bars / Cards Grid */}
      {courseMatchingScholarships.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
          <AlertCircle className="w-8 h-8 text-slate-400 mx-auto mb-2" />
          <h3 className="text-sm font-semibold text-slate-800">No scholarships found</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            No opportunities matched your current search and filter settings. Try switching stream or clearing your search.
          </p>
          <button
            onClick={() => {
              setStreamFilter('my-course');
              setFilterMode('all');
              setSearchQuery('');
            }}
            className="mt-4 px-3 py-1.5 text-xs font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg cursor-pointer transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-3.5">
          {courseMatchingScholarships.map((scholarship) => {
            const isSaved = student.savedScholarshipIds.includes(scholarship.id);
            const isApplied = student.appliedScholarshipIds.includes(scholarship.id);
            const deadlineInfo = getDaysRemaining(scholarship.deadline);
            const meetsGpa = student.cgpa >= scholarship.minCgpa;
            const isUniversal = scholarship.courseIds.includes('all');
            const isDirectCourseMatch = scholarship.courseIds.includes(student.courseId);

            return (
              <div
                key={scholarship.id}
                className={`bg-white rounded-xl border transition-all p-5 ${
                  isApplied
                    ? 'border-emerald-200 bg-emerald-50/20'
                    : 'border-slate-200 hover:border-slate-300 hover:shadow-xs'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  {/* Left Details */}
                  <div className="space-y-2 flex-1">
                    {/* Badges row */}
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      {isDirectCourseMatch ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200 text-[11px]">
                          <Sparkles className="w-3 h-3 text-indigo-500" /> Direct Course Match ({student.courseName.split(' ')[0]})
                        </span>
                      ) : isUniversal ? (
                        <span className="inline-flex items-center gap-1 font-medium text-teal-700 bg-teal-50 px-2 py-0.5 rounded border border-teal-200 text-[11px]">
                          Open to All Degrees
                        </span>
                      ) : null}

                      <span className="font-semibold text-slate-700">{scholarship.awardType}</span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className="text-slate-600 font-medium">{scholarship.provider}</span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className="text-slate-500">{scholarship.location}</span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 tracking-tight">
                      {scholarship.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
                      {scholarship.description}
                    </p>

                    {/* Eligibility & GPA Match Indicator */}
                    <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
                      {meetsGpa ? (
                        <span className="text-emerald-700 font-medium flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> GPA Match: Your {student.cgpa} satisfies {scholarship.minCgpa} requirement
                        </span>
                      ) : (
                        <span className="text-amber-700 font-medium flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 text-amber-600" /> Competitive criteria: Preferred CGPA {scholarship.minCgpa}
                        </span>
                      )}

                      <span className="text-slate-300 hidden sm:inline" aria-hidden="true">·</span>

                      <span className="text-slate-500 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span className={deadlineInfo.isOverdue ? 'text-rose-600 font-semibold' : 'text-slate-600'}>
                          Deadline: {scholarship.deadline} ({deadlineInfo.label})
                        </span>
                      </span>
                    </div>
                  </div>

                  {/* Right Grant Amount & CTAs */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                    <div className="text-left sm:text-right">
                      <span className="text-[10px] font-bold text-slate-400 block tracking-wider uppercase">SCHOLARSHIP VALUE</span>
                      <span className="text-base font-bold font-mono text-indigo-700 tabular-nums">
                        {scholarship.amount}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => toggleBookmark(scholarship.id, e)}
                        className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                          isSaved
                            ? 'bg-indigo-50 border-indigo-200 text-indigo-600'
                            : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                        }`}
                        title={isSaved ? 'Remove from bookmarks' : 'Bookmark scholarship'}
                      >
                        {isSaved ? (
                          <BookmarkCheck className="w-4 h-4 text-indigo-600" />
                        ) : (
                          <Bookmark className="w-4 h-4" />
                        )}
                      </button>

                      <a
                        href={scholarship.applicationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-indigo-600 hover:bg-slate-50 transition-colors cursor-pointer"
                        title="Open Official Portal Website"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>

                      {isApplied ? (
                        <span className="px-3 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-100 rounded-lg flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Applied
                        </span>
                      ) : (
                        <button
                          onClick={() => handleOpenApplyModal(scholarship)}
                          className="px-3.5 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors cursor-pointer shadow-xs flex items-center gap-1.5 whitespace-nowrap"
                        >
                          Check & Apply
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Application / Eligibility Modal */}
      {applicationModalOpen && selectedScholarship && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl border border-slate-200 max-w-xl w-full overflow-hidden my-8">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {selectedScholarship.title}
                </h3>
                <p className="text-xs text-slate-500">{selectedScholarship.provider}</p>
              </div>
              <button
                onClick={() => setApplicationModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmApplication} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div className="p-3 bg-indigo-50/50 rounded-lg border border-indigo-100 text-xs space-y-1">
                <div className="font-semibold text-indigo-900">Applicant Verification Dossier:</div>
                <div className="text-indigo-800">
                  {student.name} · {student.rollNumber} · {student.college}
                </div>
                <div className="text-indigo-700 font-mono">
                  Course: {student.courseName} | CGPA: {student.cgpa} / 10.0
                </div>
              </div>

              {/* Official Link Prompt */}
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between gap-3">
                <div className="text-xs">
                  <span className="font-bold text-slate-800 block">Official Application Portal</span>
                  <span className="text-slate-500 text-[11px] truncate block max-w-xs">{selectedScholarship.applicationUrl}</span>
                </div>
                <a
                  href={selectedScholarship.applicationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 text-xs font-semibold text-indigo-600 bg-white border border-indigo-200 rounded-md hover:bg-indigo-50 flex items-center gap-1 shrink-0"
                >
                  <span>Visit Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-800 mb-1.5">Eligibility Requirements Checklist:</h4>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {selectedScholarship.eligibility.map((el, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                      <span>{el}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-800 mb-1.5">Required Submission Documents:</h4>
                <div className="space-y-1 text-xs text-slate-600">
                  {selectedScholarship.requiredDocuments.map((doc, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2 rounded bg-slate-50 border border-slate-200">
                      <FileText className="w-3.5 h-3.5 text-slate-500" />
                      <span className="font-medium text-slate-700">{doc}</span>
                      <span className="text-[10px] text-emerald-700 ml-auto font-medium bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200">Verified</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Candidate Statement of Purpose (SOP) Extract:
                </label>
                <textarea
                  rows={4}
                  required
                  value={statementText}
                  onChange={(e) => setStatementText(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 font-sans"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setApplicationModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-800 rounded-lg cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors cursor-pointer shadow-xs flex items-center gap-1.5 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    'Recording Application...'
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" /> Mark Applied & Track in Portal
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
