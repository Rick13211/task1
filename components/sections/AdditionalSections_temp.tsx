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
      <h3 className="text-2xl font-bold mb-5 text-white border-b border-gray-500/30 pb-3">PhD Candidates</h3>
      <ul className="space-y-4">
        {displayItems.map((item, index) => (
          <li key={index} className={`text-sm leading-relaxed p-4 bg-white/5 rounded-xl border border-gray-500/20 hover:border-gray-400/40 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-16 overflow-hidden opacity-50' : ''}`}>
            <p className="font-semibold text-gray-200 text-base">{item.student_name} ({item.roll_no})</p>
            <p className="text-gray-300/80 mt-1"><span className="text-gray-400/70">Research Area:</span> {item.research_area}</p>
            <p className="text-xs text-gray-400/60 mt-1">Status: {item.current_status} • {item.supervisor_type} • Registered: {item.registration_year}</p>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 w-full px-4 py-2 bg-gradient-to-gray from-gray-500/20 to-gray-500/20 hover:from-gray500/30 hover:to-gray500/30 text-gray-300 hover:text-gray-200 font-medium text-sm rounded-lg border border-gray-500/30 hover:border-gray-400/50 transition-all duration-200">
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
      <h3 className="text-2xl font-bold mb-5 text-white border-b border-gray-500/30 pb-3">Project Supervision</h3>
      <ul className="space-y-4">
        {displayItems.map((item, index) => (
          <li key={index} className={`text-sm leading-relaxed p-4 bg-white/5 rounded-xl border border-gray-500/20 hover:border-gray-400/40 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-16 overflow-hidden opacity-50' : ''}`}>
            <p className="font-semibold text-gray-200 text-base">{item.project_title}</p>
            <p className="text-gray-300/80 mt-1"><span className="text-gray-400/70">Category:</span> {item.category}</p>
            <p className="text-gray-300/80 mt-1"><span className="text-gray-400/70">Students:</span> {item.student_details}</p>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 w-full px-4 py-2 bg-gradient-to-gray from-gray-500/20 to-gray-500/20 hover:from-gray500/30 hover:to-gray500/30 text-gray-300 hover:text-gray-200 font-medium text-sm rounded-lg border border-gray-500/30 hover:border-gray-400/50 transition-all duration-200">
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
      <h3 className="text-2xl font-bold mb-5 text-white border-b border-gray-500/30 pb-3">Teaching Engagement</h3>
      <ul className="space-y-4">
        {displayItems.map((item, index) => (
          <li key={index} className={`text-sm leading-relaxed p-4 bg-white/5 rounded-xl border border-gray-500/20 hover:border-gray-400/40 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-16 overflow-hidden opacity-50' : ''}`}>
            <p className="font-semibold text-gray-200 text-base">{item.course_number}: {item.course_title}</p>
            <p className="text-gray-300/80 mt-1">{item.level} • {item.course_type} • Semester {item.semester}</p>
            <p className="text-xs text-gray-400/60 mt-1">{item.student_count} students • Year: {item.years_offered}</p>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 w-full px-4 py-2 bg-gradient-to-gray from-gray-500/20 to-gray-500/20 hover:from-gray500/30 hover:to-gray500/30 text-gray-300 hover:text-gray-200 font-medium text-sm rounded-lg border border-gray-500/30 hover:border-gray-400/50 transition-all duration-200">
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
      <h3 className="text-2xl font-bold mb-5 text-white border-b border-gray-500/30 pb-3">Workshops & Conferences Organized</h3>
      <ul className="space-y-4">
        {displayItems.map((item, index) => (
          <li key={index} className={`text-sm leading-relaxed p-4 bg-white/5 rounded-xl border border-gray-500/20 hover:border-gray-400/40 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-16 overflow-hidden opacity-50' : ''}`}>
            <p className="font-semibold text-gray-200 text-base">{item.event_name}</p>
            <p className="text-gray-300/80 mt-1">{item.event_type} • Role: {item.role}</p>
            <p className="text-gray-300/80 mt-1">Sponsored by: {item.sponsored_by}</p>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 w-full px-4 py-2 bg-gradient-to-gray from-gray-500/20 to-gray-500/20 hover:from-gray500/30 hover:to-gray500/30 text-gray-300 hover:text-gray-200 font-medium text-sm rounded-lg border border-gray-500/30 hover:border-gray-400/50 transition-all duration-200">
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
      <h3 className="text-2xl font-bold mb-5 text-white border-b border-gray-500/30 pb-3">Institute Activities</h3>
      <ul className="space-y-4">
        {displayItems.map((item, index) => (
          <li key={index} className={`text-sm leading-relaxed p-4 bg-white/5 rounded-xl border border-gray-500/20 hover:border-gray-400/40 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-16 overflow-hidden opacity-50' : ''}`}>
            <p className="font-semibold text-gray-200 text-base">{item.role_position}</p>
            <p className="text-gray-300/80 mt-1">{item.institute_name}</p>
            <p className="text-xs text-gray-400/60 mt-1">{new Date(item.start_date).toLocaleDateString()} - {item.end_date === 'Continue' ? 'Present' : new Date(item.end_date).toLocaleDateString()}</p>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 w-full px-4 py-2 bg-gradient-to-gray from-gray-500/20 to-gray-500/20 hover:from-gray500/30 hover:to-gray500/30 text-gray-300 hover:text-gray-200 font-medium text-sm rounded-lg border border-gray-500/30 hover:border-gray-400/50 transition-all duration-200">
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
      <h3 className="text-2xl font-bold mb-5 text-white border-b border-gray-500/30 pb-3">Department Activities</h3>
      <ul className="space-y-4">
        {displayItems.map((item, index) => (
          <li key={index} className={`text-sm leading-relaxed p-4 bg-white/5 rounded-xl border border-gray-500/20 hover:border-gray-400/40 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-16 overflow-hidden opacity-50' : ''}`}>
            <p className="font-semibold text-gray-200 text-base">{item.activity_description}</p>
            <p className="text-gray-300/80 mt-1">{item.institute_name}</p>
            <p className="text-xs text-gray-400/60 mt-1">{new Date(item.start_date).toLocaleDateString()} - {item.end_date === 'Continue' ? 'Present' : new Date(item.end_date).toLocaleDateString()}</p>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 w-full px-4 py-2 bg-gradient-to-gray from-gray-500/20 to-gray-500/20 hover:from-gray500/30 hover:to-gray500/30 text-gray-300 hover:text-gray-200 font-medium text-sm rounded-lg border border-gray-500/30 hover:border-gray-400/50 transition-all duration-200">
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
      <h3 className="text-2xl font-bold mb-5 text-white border-b border-gray-500/30 pb-3">Conference Session Chairs</h3>
      <ul className="space-y-4">
        {displayItems.map((item, index) => (
          <li key={index} className={`text-sm leading-relaxed p-4 bg-white/5 rounded-xl border border-gray-500/20 hover:border-gray-400/40 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-16 overflow-hidden opacity-50' : ''}`}>
            <p className="font-semibold text-gray-200 text-base">{item.conference_name}</p>
            <p className="text-gray-300/80 mt-1">{item.institute_name}, {item.place}</p>
            <p className="text-xs text-gray-400/60 mt-1">{new Date(item.from_date).toLocaleDateString()} - {new Date(item.to_date).toLocaleDateString()}</p>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 w-full px-4 py-2 bg-gradient-to-gray from-gray-500/20 to-gray-500/20 hover:from-gray500/30 hover:to-gray500/30 text-gray-300 hover:text-gray-200 font-medium text-sm rounded-lg border border-gray-500/30 hover:border-gray-400/50 transition-all duration-200">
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
      <h3 className="text-2xl font-bold mb-5 text-white border-b border-gray-500/30 pb-3">International Journal Reviewers</h3>
      <ul className="space-y-4">
        {displayItems.map((item, index) => (
          <li key={index} className={`text-sm leading-relaxed p-4 bg-white/5 rounded-xl border border-gray-500/20 hover:border-gray-400/40 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-16 overflow-hidden opacity-50' : ''}`}>
            <p className="font-semibold text-gray-200 text-base">{item.name}</p>
            <p className="text-xs text-gray-400/60 mt-1">{new Date(item.from_date).toLocaleDateString()} - {item.is_continuing ? 'Present' : (item.to_date ? new Date(item.to_date).toLocaleDateString() : 'N/A')}</p>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 w-full px-4 py-2 bg-gradient-to-gray from-gray-500/20 to-gray-500/20 hover:from-gray500/30 hover:to-gray500/30 text-gray-300 hover:text-gray-200 font-medium text-sm rounded-lg border border-gray-500/30 hover:border-gray-400/50 transition-all duration-200">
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
      <h3 className="text-2xl font-bold mb-5 text-white border-b border-gray-500/30 pb-3">Talks & Lectures</h3>
      <ul className="space-y-4">
        {displayItems.map((item, index) => (
          <li key={index} className={`text-sm leading-relaxed p-4 bg-white/5 rounded-xl border border-gray-500/20 hover:border-gray-400/40 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-16 overflow-hidden opacity-50' : ''}`}>
            <p className="font-semibold text-gray-200 text-base">{item.topic}</p>
            <p className="text-gray-300/80 mt-1">{item.event_name}</p>
            <p className="text-gray-300/80 mt-1">{item.institute_name}</p>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 w-full px-4 py-2 bg-gradient-to-gray from-gray-500/20 to-gray-500/20 hover:from-gray500/30 hover:to-gray500/30 text-gray-300 hover:text-gray-200 font-medium text-sm rounded-lg border border-gray-500/30 hover:border-gray-400/50 transition-all duration-200">
          {isExpanded ? '↑ Show less' : '↓ Show more'}
        </button>
      )}
    </section>
  );
}
