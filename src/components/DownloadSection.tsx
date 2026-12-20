import React, { useState } from 'react';
import { DownloadResource, StudentProfile } from '../types';
import { DOWNLOAD_RESOURCES } from '../data/downloadsData';
import { downloadTextFile } from '../utils/helpers';
import { 
  DownloadCloud, 
  FileText, 
  Check, 
  Search, 
  Archive, 
  FileCode, 
  BookOpen, 
  Sparkles,
  CheckCircle2,
  Youtube,
  Headphones,
  ExternalLink,
  WifiOff
} from 'lucide-react';

interface DownloadSectionProps {
  student: StudentProfile;
  onUpdateStudent: (updated: StudentProfile) => void;
}

export const DownloadSection: React.FC<DownloadSectionProps> = ({
  student,
  onUpdateStudent,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  // Filter resources for student's course or universal
  const filteredResources = DOWNLOAD_RESOURCES.filter((res) => {
    const matchesCourse = res.courseId === student.courseId || res.courseId === 'all';
    if (!matchesCourse) return false;

    if (selectedCategory !== 'all') {
      if (selectedCategory === 'YouTube Downloads') {
        if (res.category !== 'YouTube Lecture Notes' && res.category !== 'YouTube Audio Pod') {
          return false;
        }
      } else if (res.category !== selectedCategory) {
        return false;
      }
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const inTitle = res.title.toLowerCase().includes(q);
      const inDesc = res.description.toLowerCase().includes(q);
      const inInst = res.institution?.toLowerCase().includes(q) || false;
      if (!inTitle && !inDesc && !inInst) return false;
    }

    return true;
  });

  const handleDownload = (resource: DownloadResource) => {
    setDownloadingId(resource.id);

    try {
      const fileContent = resource.generateContent(student);
      const extension = resource.fileType === 'MP3 Script' ? 'txt' : resource.fileType.toLowerCase();
      const sanitizedTitle = resource.title.replace(/[^a-zA-Z0-9_-]/g, '_');
      const filename = `${sanitizedTitle}.${extension}`;

      downloadTextFile(filename, fileContent);

      // Record in student profile
      const updatedIds = student.downloadedResourceIds.includes(resource.id)
        ? student.downloadedResourceIds
        : [...student.downloadedResourceIds, resource.id];

      onUpdateStudent({
        ...student,
        downloadedResourceIds: updatedIds,
      });
    } catch (e) {
      console.error('Download error', e);
    } finally {
      setTimeout(() => setDownloadingId(null), 700);
    }
  };

  const handleDownloadAllBundle = () => {
    let bundle = `========================================================================
JANCONNECT MASTER ACADEMIC RESOURCE BUNDLE (INCLUDING YOUTUBE LECTURE PACKS)
Recipient:   ${student.name} (${student.rollNumber})
Institution: ${student.college}
Course:      ${student.courseName}
Bundle Date: ${new Date().toLocaleString()}
========================================================================\n\n`;

    filteredResources.forEach((res, idx) => {
      bundle += `\n########################################################################\n`;
      bundle += `RESOURCE ${idx + 1}: ${res.title.toUpperCase()}\n`;
      bundle += `Category: ${res.category} | File Type: ${res.fileType}\n`;
      if (res.youtubeUrl) bundle += `YouTube Source: ${res.youtubeUrl}\n`;
      bundle += `########################################################################\n\n`;
      bundle += res.generateContent(student);
      bundle += `\n\n`;
    });

    downloadTextFile(
      `${student.courseId.toUpperCase()}_Complete_Study_Kit_${student.name.replace(/\s+/g, '_')}.txt`,
      bundle
    );

    // Mark all as downloaded
    const allIds = Array.from(new Set([...student.downloadedResourceIds, ...filteredResources.map((r) => r.id)]));
    onUpdateStudent({
      ...student,
      downloadedResourceIds: allIds,
    });
  };

  const categories = [
    { id: 'all', label: 'All Resources' },
    { id: 'YouTube Downloads', label: 'YouTube Downloads' },
    { id: 'Formula Cheat Sheet', label: 'Formula Sheets' },
    { id: 'Past Exam Papers', label: 'Solved Past Papers' },
    { id: 'Templates & SOPs', label: 'SOPs & Templates' },
    { id: 'Project Blueprint', label: 'Project Blueprints' },
    { id: 'Syllabus & Notes', label: 'Lab & Notes' },
  ];

  const youtubeDownloadsCount = DOWNLOAD_RESOURCES.filter(
    (r) => (r.courseId === student.courseId || r.courseId === 'all') && (r.category === 'YouTube Lecture Notes' || r.category === 'YouTube Audio Pod')
  ).length;

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <span>Academic Downloads & Resources</span>
            <span className="text-xs font-normal text-slate-500">
              ({filteredResources.length} files tailored to {student.courseName})
            </span>
          </h2>
          <p className="text-xs text-slate-500">
            Download YouTube lecture transcripts, formula cheat sheets, solved question banks, and project blueprints
          </p>
        </div>

        <button
          onClick={handleDownloadAllBundle}
          className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors cursor-pointer shadow-xs flex items-center gap-2 shrink-0"
        >
          <Archive className="w-4 h-4" /> Download Complete Course Kit (.txt)
        </button>
      </div>

      {/* Low-Bandwidth YouTube Banner in Downloads */}
      <div className="bg-red-950/90 text-white rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs border border-red-900/60">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-red-600 text-white flex items-center justify-center shrink-0 shadow-xs">
            <Youtube className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm">Direct YouTube Lecture Downloads</span>
              <span className="text-[10px] bg-red-500/20 text-red-200 border border-red-400/30 px-2 py-0.5 rounded font-mono">
                {youtubeDownloadsCount} Packages Available
              </span>
            </div>
            <p className="text-xs text-red-200 mt-0.5">
              Download compressed PDF handouts and audio summaries extracted from official university YouTube video lectures.
            </p>
          </div>
        </div>

        <button
          onClick={() => setSelectedCategory('YouTube Downloads')}
          className="px-3.5 py-1.5 text-xs font-bold bg-white text-red-950 hover:bg-red-50 rounded-lg transition-colors cursor-pointer shrink-0 flex items-center gap-1.5 shadow-xs"
        >
          <Youtube className="w-3.5 h-3.5 text-red-600" /> View YouTube Files Only
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-lg overflow-x-auto no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1 ${
                selectedCategory === cat.id
                  ? 'bg-white text-slate-900 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat.id === 'YouTube Downloads' && <Youtube className="w-3.5 h-3.5 text-red-600" />}
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search documents or notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Download Cards Grid */}
      {filteredResources.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
          <FileText className="w-8 h-8 text-slate-400 mx-auto mb-2" />
          <h3 className="text-sm font-semibold text-slate-800">No resources matched your filter</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Try choosing another category or clearing your search term.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredResources.map((res) => {
            const isDownloaded = student.downloadedResourceIds.includes(res.id);
            const isProcessing = downloadingId === res.id;
            const isYouTube = res.category === 'YouTube Lecture Notes' || res.category === 'YouTube Audio Pod';

            return (
              <div
                key={res.id}
                className={`bg-white rounded-xl border p-5 shadow-xs transition-all flex flex-col justify-between space-y-4 ${
                  isYouTube ? 'border-red-200 hover:border-red-300' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="space-y-2">
                  {/* Category and format unboxed metadata */}
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className={`font-semibold flex items-center gap-1 ${isYouTube ? 'text-red-600' : 'text-indigo-600'}`}>
                      {isYouTube && <Youtube className="w-3.5 h-3.5" />}
                      <span>{res.category}</span>
                    </span>
                    <span className="font-mono text-slate-600">
                      {res.fileType} · {res.size}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {res.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-2">
                    {res.description}
                  </p>

                  {/* YouTube Specific Source Link & Academic Institution */}
                  {res.youtubeUrl && (
                    <div className="p-2 bg-slate-50 rounded-md border border-slate-200 flex items-center justify-between text-[11px]">
                      <span className="text-slate-600 truncate max-w-[240px]">
                        Source: {res.institution} ({res.videoDuration})
                      </span>
                      <a
                        href={res.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-red-600 hover:text-red-700 font-semibold flex items-center gap-1 shrink-0 ml-2"
                      >
                        <span>Watch on YouTube</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}

                  <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-1">
                    <span>Includes student watermark: {student.rollNumber}</span>
                    <span>·</span>
                    <span className="font-mono">{res.downloadCount.toLocaleString()} downloads</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                  {isDownloaded ? (
                    <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Stored in Offline Vault
                    </span>
                  ) : (
                    <span className="text-xs text-slate-400">Ready for instant download</span>
                  )}

                  <button
                    onClick={() => handleDownload(res)}
                    disabled={isProcessing}
                    className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer shadow-xs flex items-center gap-1.5 ${
                      isDownloaded
                        ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300'
                        : isYouTube
                        ? 'bg-red-600 hover:bg-red-700 text-white'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    <DownloadCloud className="w-3.5 h-3.5" />
                    {isProcessing ? 'Generating File...' : isDownloaded ? 'Download Again' : 'Download File'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

