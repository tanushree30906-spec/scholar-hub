import React, { useState } from 'react';
import { Competition, StudentProfile } from '../types';
import { COMPETITIONS } from '../data/competitionsData';
import { getDaysRemaining } from '../utils/helpers';
import { 
  Trophy, 
  Users, 
  Calendar, 
  Globe, 
  Search, 
  CheckCircle2, 
  Check, 
  X, 
  Layers, 
  Award,
  Sparkles,
  ExternalLink,
  Filter,
  Send,
  Building,
  Target
} from 'lucide-react';

interface CompetitionsSectionProps {
  student: StudentProfile;
  onUpdateStudent: (updated: StudentProfile) => void;
}

export const CompetitionsSection: React.FC<CompetitionsSectionProps> = ({
  student,
  onUpdateStudent,
}) => {
  const [streamFilter, setStreamFilter] = useState<string>('my-course');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [registrationModalOpen, setRegistrationModalOpen] = useState(false);
  const [selectedCompetition, setSelectedCompetition] = useState<Competition | null>(null);
  const [teamName, setTeamName] = useState(`${student.name.split(' ')[0]}'s Innovators`);
  const [role, setRole] = useState('Technical Lead & Developer');
  const [projectIdea, setProjectIdea] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredCompetitions = COMPETITIONS.filter((c) => {
    // Stream matching
    if (streamFilter === 'my-course') {
      const matchesStudent = c.courseIds.includes(student.courseId) || c.courseIds.includes('all');
      if (!matchesStudent) return false;
    } else if (streamFilter !== 'all-streams') {
      const matchesSelected = c.courseIds.includes(streamFilter) || c.courseIds.includes('all');
      if (!matchesSelected) return false;
    }

    // Category matching
    if (selectedCategory !== 'all' && c.category !== selectedCategory) {
      return false;
    }

    // Search query matching
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const inTitle = c.title.toLowerCase().includes(q);
      const inOrg = c.organizer.toLowerCase().includes(q);
      const inDesc = c.description.toLowerCase().includes(q);
      if (!inTitle && !inOrg && !inDesc) return false;
    }

    return true;
  });

  const handleOpenRegister = (comp: Competition) => {
    setSelectedCompetition(comp);
    setTeamName(`${student.name.split(' ')[0]}_${comp.category.split(' ')[0]}`);
    setProjectIdea(`Our project leverages ${student.courseName} principles to design a high-reliability system for the ${comp.title} problem statement.`);
    setRegistrationModalOpen(true);
  };

  const handleConfirmRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCompetition) return;
    setIsSubmitting(true);

    setTimeout(() => {
      const alreadyRegistered = student.registeredCompetitionIds.includes(selectedCompetition.id);
      const updatedIds = alreadyRegistered
        ? student.registeredCompetitionIds
        : [...student.registeredCompetitionIds, selectedCompetition.id];

      onUpdateStudent({
        ...student,
        registeredCompetitionIds: updatedIds,
      });
      setIsSubmitting(false);
      setRegistrationModalOpen(false);
    }, 500);
  };

  const streamOptions = [
    { id: 'my-course', label: `My Stream: ${student.courseName.split(' ')[0]}` },
    { id: 'all-streams', label: 'All Streams & Intercollegiate' },
    { id: 'cs', label: 'Computer Science & AI' },
    { id: 'ece', label: 'Electronics & Comm.' },
    { id: 'mech', label: 'Mechanical & Mechatronics' },
    { id: 'biotech', label: 'Biotechnology' },
    { id: 'business', label: 'Business & Management' },
    { id: 'civil', label: 'Civil & Infrastructure' },
  ];

  const categories = [
    { id: 'all', label: 'All Contests' },
    { id: 'Hackathon', label: 'Hackathons' },
    { id: 'Design Challenge', label: 'Design Challenges' },
    { id: 'Robotics Cup', label: 'Robotics Cups' },
    { id: 'Case Competition', label: 'Case Competitions' },
    { id: 'Research Symposium', label: 'Research Symposia' },
  ];

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            <span>Real Course Competitions & Hackathons</span>
            <span className="text-xs font-normal text-slate-500">
              ({filteredCompetitions.length} active opportunities)
            </span>
          </h2>
          <p className="text-xs text-slate-500">
            Smart India Hackathon, ACM ICPC, BAJA SAE, iGEM, and premier corporate campus challenges
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search contests or hosts..."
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
            <span>Stream Domain Filter:</span>
          </span>
          <span className="text-[11px] text-slate-500">
            Student stream: <strong className="text-indigo-600 font-semibold">{student.courseName}</strong>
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

      {/* Category filter pills/buttons */}
      <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-lg overflow-x-auto no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-white text-slate-900 shadow-xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Competition Cards Grid */}
      {filteredCompetitions.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
          <Trophy className="w-8 h-8 text-slate-400 mx-auto mb-2" />
          <h3 className="text-sm font-semibold text-slate-800">No competitions found</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            No events matched your category or search query. Try resetting your filter.
          </p>
          <button
            onClick={() => {
              setStreamFilter('my-course');
              setSelectedCategory('all');
              setSearchQuery('');
            }}
            className="mt-4 px-3 py-1.5 text-xs font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg cursor-pointer transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredCompetitions.map((comp) => {
            const isRegistered = student.registeredCompetitionIds.includes(comp.id);
            const deadlineInfo = getDaysRemaining(comp.deadline);
            const isDirectCourseMatch = comp.courseIds.includes(student.courseId);
            const isUniversal = comp.courseIds.includes('all');

            return (
              <div
                key={comp.id}
                className={`bg-white rounded-xl border transition-all p-5 flex flex-col justify-between ${
                  isRegistered
                    ? 'border-emerald-200 bg-emerald-50/20'
                    : 'border-slate-200 hover:border-slate-300 hover:shadow-xs'
                }`}
              >
                <div className="space-y-3">
                  {/* Top Metadata */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {isDirectCourseMatch ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200 text-[10px]">
                            <Sparkles className="w-3 h-3 text-indigo-500" /> {student.courseName.split(' ')[0]} Match
                          </span>
                        ) : isUniversal ? (
                          <span className="inline-flex items-center gap-1 font-medium text-teal-700 bg-teal-50 px-2 py-0.5 rounded border border-teal-200 text-[10px]">
                            All Streams
                          </span>
                        ) : null}

                        <span className="text-[11px] font-semibold text-slate-700">
                          {comp.category}
                        </span>
                        <span aria-hidden="true" className="text-slate-300">·</span>
                        <span className="text-[11px] text-slate-500 flex items-center gap-1">
                          <Globe className="w-3 h-3 text-slate-400" /> {comp.mode}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-slate-900 leading-snug">
                        {comp.title}
                      </h3>
                      <p className="text-xs text-indigo-600 font-medium">{comp.organizer}</p>
                    </div>

                    <a
                      href={comp.registrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-slate-100 rounded-lg transition-colors shrink-0"
                      title="Visit Official Portal"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {comp.description}
                  </p>

                  {/* Prize pool & Team */}
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500">Prize Pool / Awards:</span>
                      <span className="font-bold font-mono text-emerald-700 text-right">
                        {comp.prizePool}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-200/60">
                      <span className="text-slate-500 flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-slate-400" /> Team Size:
                      </span>
                      <span className="font-medium text-slate-800">{comp.teamSize}</span>
                    </div>
                  </div>

                  {/* Stages snapshot */}
                  <div className="space-y-1 pt-1">
                    <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">
                      Event Stages:
                    </span>
                    <ul className="text-xs text-slate-600 space-y-1">
                      {comp.stages.slice(0, 2).map((stg, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                          <span className="truncate">{stg}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Perks chips */}
                  <div className="flex flex-wrap gap-1 pt-1">
                    {comp.perks.map((p, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 text-[10px] font-medium bg-slate-100 text-slate-600 rounded"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer and Actions */}
                <div className="pt-4 mt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span className={deadlineInfo.isOverdue ? 'text-rose-600 font-semibold' : 'text-slate-600'}>
                      Reg Deadline: {comp.deadline}
                    </span>
                  </span>

                  <div className="flex items-center gap-2">
                    <a
                      href={comp.registrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-1"
                    >
                      <span>Website</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>

                    {isRegistered ? (
                      <span className="px-3 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-100 rounded-lg flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5" /> Registered
                      </span>
                    ) : (
                      <button
                        onClick={() => handleOpenRegister(comp)}
                        className="px-3.5 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors cursor-pointer shadow-xs whitespace-nowrap"
                      >
                        Register Team
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Registration Modal */}
      {registrationModalOpen && selectedCompetition && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden my-8">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {selectedCompetition.title}
                </h3>
                <p className="text-xs text-slate-500">{selectedCompetition.organizer}</p>
              </div>
              <button
                onClick={() => setRegistrationModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmRegistration} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-lg text-xs space-y-1 text-amber-900">
                <div className="font-semibold flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-600" />
                  <span>Competition Stakes & Perks:</span>
                </div>
                <div>{selectedCompetition.prizePool}</div>
                <div className="text-[11px] text-amber-700">Team Format: {selectedCompetition.teamSize} · Mode: {selectedCompetition.mode}</div>
              </div>

              {/* Official Link Prompt */}
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between gap-3">
                <div className="text-xs">
                  <span className="font-bold text-slate-800 block">Official Competition Portal</span>
                  <span className="text-slate-500 text-[11px] truncate block max-w-xs">{selectedCompetition.registrationUrl}</span>
                </div>
                <a
                  href={selectedCompetition.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 text-xs font-semibold text-indigo-600 bg-white border border-indigo-200 rounded-md hover:bg-indigo-50 flex items-center gap-1 shrink-0"
                >
                  <span>Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Team Name:
                </label>
                <input
                  type="text"
                  required
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Your Primary Team Role:
                </label>
                <input
                  type="text"
                  required
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Project Concept Abstract:
                </label>
                <textarea
                  rows={3}
                  required
                  value={projectIdea}
                  onChange={(e) => setProjectIdea(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 font-sans"
                />
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-800 mb-1">Competition Milestone Timeline:</h4>
                <div className="space-y-1 text-xs text-slate-600">
                  {selectedCompetition.stages.map((stg, idx) => (
                    <div key={idx} className="p-2 rounded bg-slate-50 border border-slate-200 flex items-center gap-2">
                      <Target className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                      <span>{stg}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setRegistrationModalOpen(false)}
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
                    'Registering...'
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" /> Confirm JanConnect Registration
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
