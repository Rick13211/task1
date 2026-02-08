'use client';
import { useState } from 'react';
import { PhDCandidate, ProjectSupervision, TeachingEngagement, WorkshopConference, InstituteActivity, DepartmentActivity, ConferenceSessionChair, JournalReviewer, TalkLecture } from '../types';

// PhD Candidates Section
export function PhDCandidatesSection({ items }: { items: PhDCandidate[] | undefined }) {
  const [isExpanded, setIsExpanded] = useState(false);
  if (!items || items.length === 0) return null;
  const displayItems = isExpanded ? items : items.slice(0, 4);
  const hasMore = items.length > 4;

  return (
    <section className="mb-6 p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 shadow-xl hover:bg-white/10 transition-all duration-300">
      <h3 className="text-2xl font-bold mb-5 text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-purple-400 border-b border-violet-500/30 pb-3">PhD Candidates</h3>
      <ul className="space-y-4">
        {displayItems.map((item, index) => (
          <li key={index} className={`text-sm leading-relaxed p-4 bg-white/5 rounded-xl border border-violet-500/20 hover:border-violet-400/40 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-16 overflow-hidden opacity-50' : ''}`}>
            <p className="font-semibold text-violet-200 text-base">{item.student_name} ({item.roll_no})</p>
            <p className="text-violet-300/80 mt-1"><span className="text-violet-400/70">Research Area:</span> {item.research_area}</p>
            <p className="text-xs text-violet-400/60 mt-1">Status: {item.current_status} • {item.supervisor_type} • Registered: {item.registration_year}</p>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 w-full px-4 py-2 bg-gradient-to-r from-violet-500/20 to-purple-500/20 hover:from-violet-500/30 hover:to-purple-500/30 text-violet-300 hover:text-violet-200 font-medium text-sm rounded-lg border border-violet-500/30 hover:border-violet-400/50 transition-all duration-200">
          {isExpanded ? '↑ Show less' : '↓ Show more'}
        </button>
      )}
    </section>
  );
}

// Project Supervision Section
export function ProjectSupervisionSection({ items }: { items: ProjectSupervision[] | undefined }) {
  const [isExpanded, setIsExpanded] = useState(false);
  if (!items || items.length === 0) return null;
  const displayItems = isExpanded ? items : items.slice(0, 4);
  const hasMore = items.length > 4;

  return (
    <section className="mb-6 p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 shadow-xl hover:bg-white/10 transition-all duration-300">
      <h3 className="text-2xl font-bold mb-5 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 border-b border-blue-500/30 pb-3">Project Supervision</h3>
      <ul className="space-y-4">
        {displayItems.map((item, index) => (
          <li key={index} className={`text-sm leading-relaxed p-4 bg-white/5 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-16 overflow-hidden opacity-50' : ''}`}>
            <p className="font-semibold text-blue-200 text-base">{item.project_title}</p>
            <p className="text-blue-300/80 mt-1"><span className="text-blue-400/70">Category:</span> {item.category}</p>
            <p className="text-blue-300/80 mt-1"><span className="text-blue-400/70">Students:</span> {item.student_details}</p>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 w-full px-4 py-2 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 hover:from-blue-500/30 hover:to-indigo-500/30 text-blue-300 hover:text-blue-200 font-medium text-sm rounded-lg border border-blue-500/30 hover:border-blue-400/50 transition-all duration-200">
          {isExpanded ? '↑ Show less' : '↓ Show more'}
        </button>
      )}
    </section>
  );
}

// Teaching Engagement Section
export function TeachingEngagementSection({ items }: { items: TeachingEngagement[] | undefined }) {
  const [isExpanded, setIsExpanded] = useState(false);
  if (!items || items.length === 0) return null;
  const displayItems = isExpanded ? items : items.slice(0, 4);
  const hasMore = items.length > 4;

  return (
    <section className="mb-6 p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 shadow-xl hover:bg-white/10 transition-all duration-300">
      <h3 className="text-2xl font-bold mb-5 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400 border-b border-yellow-500/30 pb-3">Teaching Engagement</h3>
      <ul className="space-y-4">
        {displayItems.map((item, index) => (
          <li key={index} className={`text-sm leading-relaxed p-4 bg-white/5 rounded-xl border border-yellow-500/20 hover:border-yellow-400/40 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-16 overflow-hidden opacity-50' : ''}`}>
            <p className="font-semibold text-yellow-200 text-base">{item.course_number}: {item.course_title}</p>
            <p className="text-yellow-300/80 mt-1">{item.level} • {item.course_type} • Semester {item.semester}</p>
            <p className="text-xs text-yellow-400/60 mt-1">{item.student_count} students • Year: {item.years_offered}</p>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 w-full px-4 py-2 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 hover:from-yellow-500/30 hover:to-orange-500/30 text-yellow-300 hover:text-yellow-200 font-medium text-sm rounded-lg border border-yellow-500/30 hover:border-yellow-400/50 transition-all duration-200">
          {isExpanded ? '↑ Show less' : '↓ Show more'}
        </button>
      )}
    </section>
  );
}

// Workshops & Conferences Section
export function WorkshopsConferencesSection({ items }: { items: WorkshopConference[] | undefined }) {
  const [isExpanded, setIsExpanded] = useState(false);
  if (!items || items.length === 0) return null;
  const displayItems = isExpanded ? items : items.slice(0, 4);
  const hasMore = items.length > 4;

  return (
    <section className="mb-6 p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 shadow-xl hover:bg-white/10 transition-all duration-300">
      <h3 className="text-2xl font-bold mb-5 text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-pink-400 border-b border-rose-500/30 pb-3">Workshops & Conferences Organized</h3>
      <ul className="space-y-4">
        {displayItems.map((item, index) => (
          <li key={index} className={`text-sm leading-relaxed p-4 bg-white/5 rounded-xl border border-rose-500/20 hover:border-rose-400/40 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-16 overflow-hidden opacity-50' : ''}`}>
            <p className="font-semibold text-rose-200 text-base">{item.event_name}</p>
            <p className="text-rose-300/80 mt-1">{item.event_type} • Role: {item.role}</p>
            <p className="text-rose-300/80 mt-1">Sponsored by: {item.sponsored_by}</p>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 w-full px-4 py-2 bg-gradient-to-r from-rose-500/20 to-pink-500/20 hover:from-rose-500/30 hover:to-pink-500/30 text-rose-300 hover:text-rose-200 font-medium text-sm rounded-lg border border-rose-500/30 hover:border-rose-400/50 transition-all duration-200">
          {isExpanded ? '↑ Show less' : '↓ Show more'}
        </button>
      )}
    </section>
  );
}

// Institute Activities Section
export function InstituteActivitiesSection({ items }: { items: InstituteActivity[] | undefined }) {
  const [isExpanded, setIsExpanded] = useState(false);
  if (!items || items.length === 0) return null;
  const displayItems = isExpanded ? items : items.slice(0, 4);
  const hasMore = items.length > 4;

  return (
    <section className="mb-6 p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 shadow-xl hover:bg-white/10 transition-all duration-300">
      <h3 className="text-2xl font-bold mb-5 text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-green-400 border-b border-lime-500/30 pb-3">Institute Activities</h3>
      <ul className="space-y-4">
        {displayItems.map((item, index) => (
          <li key={index} className={`text-sm leading-relaxed p-4 bg-white/5 rounded-xl border border-lime-500/20 hover:border-lime-400/40 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-16 overflow-hidden opacity-50' : ''}`}>
            <p className="font-semibold text-lime-200 text-base">{item.role_position}</p>
            <p className="text-lime-300/80 mt-1">{item.institute_name}</p>
            <p className="text-xs text-lime-400/60 mt-1">{new Date(item.start_date).toLocaleDateString()} - {item.end_date === 'Continue' ? 'Present' : new Date(item.end_date).toLocaleDateString()}</p>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 w-full px-4 py-2 bg-gradient-to-r from-lime-500/20 to-green-500/20 hover:from-lime-500/30 hover:to-green-500/30 text-lime-300 hover:text-lime-200 font-medium text-sm rounded-lg border border-lime-500/30 hover:border-lime-400/50 transition-all duration-200">
          {isExpanded ? '↑ Show less' : '↓ Show more'}
        </button>
      )}
    </section>
  );
}

// Department Activities Section
export function DepartmentActivitiesSection({ items }: { items: DepartmentActivity[] | undefined }) {
  const [isExpanded, setIsExpanded] = useState(false);
  if (!items || items.length === 0) return null;
  const displayItems = isExpanded ? items : items.slice(0, 4);
  const hasMore = items.length > 4;

  return (
    <section className="mb-6 p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 shadow-xl hover:bg-white/10 transition-all duration-300">
      <h3 className="text-2xl font-bold mb-5 text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-400 border-b border-sky-500/30 pb-3">Department Activities</h3>
      <ul className="space-y-4">
        {displayItems.map((item, index) => (
          <li key={index} className={`text-sm leading-relaxed p-4 bg-white/5 rounded-xl border border-sky-500/20 hover:border-sky-400/40 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-16 overflow-hidden opacity-50' : ''}`}>
            <p className="font-semibold text-sky-200 text-base">{item.activity_description}</p>
            <p className="text-sky-300/80 mt-1">{item.institute_name}</p>
            <p className="text-xs text-sky-400/60 mt-1">{new Date(item.start_date).toLocaleDateString()} - {item.end_date === 'Continue' ? 'Present' : new Date(item.end_date).toLocaleDateString()}</p>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 w-full px-4 py-2 bg-gradient-to-r from-sky-500/20 to-blue-500/20 hover:from-sky-500/30 hover:to-blue-500/30 text-sky-300 hover:text-sky-200 font-medium text-sm rounded-lg border border-sky-500/30 hover:border-sky-400/50 transition-all duration-200">
          {isExpanded ? '↑ Show less' : '↓ Show more'}
        </button>
      )}
    </section>
  );
}

// Conference Session Chairs Section
export function ConferenceSessionChairsSection({ items }: { items: ConferenceSessionChair[] | undefined }) {
  const [isExpanded, setIsExpanded] = useState(false);
  if (!items || items.length === 0) return null;
  const displayItems = isExpanded ? items : items.slice(0, 4);
  const hasMore = items.length > 4;

  return (
    <section className="mb-6 p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 shadow-xl hover:bg-white/10 transition-all duration-300">
      <h3 className="text-2xl font-bold mb-5 text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-pink-400 border-b border-fuchsia-500/30 pb-3">Conference Session Chairs</h3>
      <ul className="space-y-4">
        {displayItems.map((item, index) => (
          <li key={index} className={`text-sm leading-relaxed p-4 bg-white/5 rounded-xl border border-fuchsia-500/20 hover:border-fuchsia-400/40 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-16 overflow-hidden opacity-50' : ''}`}>
            <p className="font-semibold text-fuchsia-200 text-base">{item.conference_name}</p>
            <p className="text-fuchsia-300/80 mt-1">{item.institute_name}, {item.place}</p>
            <p className="text-xs text-fuchsia-400/60 mt-1">{new Date(item.from_date).toLocaleDateString()} - {new Date(item.to_date).toLocaleDateString()}</p>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 w-full px-4 py-2 bg-gradient-to-r from-fuchsia-500/20 to-pink-500/20 hover:from-fuchsia-500/30 hover:to-pink-500/30 text-fuchsia-300 hover:text-fuchsia-200 font-medium text-sm rounded-lg border border-fuchsia-500/30 hover:border-fuchsia-400/50 transition-all duration-200">
          {isExpanded ? '↑ Show less' : '↓ Show more'}
        </button>
      )}
    </section>
  );
}

// Journal Reviewers Section
export function JournalReviewersSection({ items }: { items: JournalReviewer[] | undefined }) {
  const [isExpanded, setIsExpanded] = useState(false);
  if (!items || items.length === 0) return null;
  const displayItems = isExpanded ? items : items.slice(0, 4);
  const hasMore = items.length > 4;

  return (
    <section className="mb-6 p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 shadow-xl hover:bg-white/10 transition-all duration-300">
      <h3 className="text-2xl font-bold mb-5 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400 border-b border-cyan-500/30 pb-3">International Journal Reviewers</h3>
      <ul className="space-y-4">
        {displayItems.map((item, index) => (
          <li key={index} className={`text-sm leading-relaxed p-4 bg-white/5 rounded-xl border border-cyan-500/20 hover:border-cyan-400/40 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-16 overflow-hidden opacity-50' : ''}`}>
            <p className="font-semibold text-cyan-200 text-base">{item.name}</p>
            <p className="text-xs text-cyan-400/60 mt-1">{new Date(item.from_date).toLocaleDateString()} - {item.is_continuing ? 'Present' : (item.to_date ? new Date(item.to_date).toLocaleDateString() : 'N/A')}</p>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 w-full px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-teal-500/20 hover:from-cyan-500/30 hover:to-teal-500/30 text-cyan-300 hover:text-cyan-200 font-medium text-sm rounded-lg border border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-200">
          {isExpanded ? '↑ Show less' : '↓ Show more'}
        </button>
      )}
    </section>
  );
}

// Talks & Lectures Section
export function TalksLecturesSection({ items }: { items: TalkLecture[] | undefined }) {
  const [isExpanded, setIsExpanded] = useState(false);
  if (!items || items.length === 0) return null;
  const displayItems = isExpanded ? items : items.slice(0, 4);
  const hasMore = items.length > 4;

  return (
    <section className="mb-6 p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 shadow-xl hover:bg-white/10 transition-all duration-300">
      <h3 className="text-2xl font-bold mb-5 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-400 border-b border-amber-500/30 pb-3">Talks & Lectures</h3>
      <ul className="space-y-4">
        {displayItems.map((item, index) => (
          <li key={index} className={`text-sm leading-relaxed p-4 bg-white/5 rounded-xl border border-amber-500/20 hover:border-amber-400/40 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-16 overflow-hidden opacity-50' : ''}`}>
            <p className="font-semibold text-amber-200 text-base">{item.topic}</p>
            <p className="text-amber-300/80 mt-1">{item.event_name}</p>
            <p className="text-amber-300/80 mt-1">{item.institute_name}</p>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 w-full px-4 py-2 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 hover:from-amber-500/30 hover:to-yellow-500/30 text-amber-300 hover:text-amber-200 font-medium text-sm rounded-lg border border-amber-500/30 hover:border-amber-400/50 transition-all duration-200">
          {isExpanded ? '↑ Show less' : '↓ Show more'}
        </button>
      )}
    </section>
  );
}
