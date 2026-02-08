'use client';
import { useState } from 'react';
import { WorkExperience } from '../types';

interface WorkExperienceSectionProps {
  items: WorkExperience[] | undefined;
}

export default function WorkExperienceSection({ items }: WorkExperienceSectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!items || items.length === 0) return null;

  const displayItems = isExpanded ? items : items.slice(0, 4);
  const hasMore = items.length > 4;

  return (
    <section className="mb-4 sm:mb-6 p-4 sm:p-6 bg-white/5 backdrop-blur-lg rounded-xl sm:rounded-2xl border border-white/10 shadow-xl hover:bg-white/10 transition-all duration-300">
      <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-5 text-white border-b border-gray-500/30 pb-2 sm:pb-3">
        Work Experience
      </h3>
      <ul className="space-y-3 sm:space-y-4">
        {displayItems.map((item, index) => (
          <li
            key={index}
            className={`text-xs sm:text-sm leading-relaxed p-3 sm:p-4 bg-white/5 rounded-lg sm:rounded-xl border border-gray-500/20 hover:border-gray-400/40 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-14 sm:max-h-16 overflow-hidden opacity-50' : ''
              }`}
          >
            <p className="font-semibold text-gray-100 text-sm sm:text-base break-words">{item.work_experiences}</p>
            <p className="text-gray-300/80 mt-1 break-words">{item.institute}</p>
            <p className="text-xs text-gray-400/60 mt-1">
              {new Date(item.start_date).toLocaleDateString()} - {item.end_date ? new Date(item.end_date).toLocaleDateString() : 'Present'}
            </p>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-3 sm:mt-4 w-full px-3 sm:px-4 py-2 bg-gray-700/40 hover:bg-gray-600/50 text-gray-200 hover:text-white font-medium text-xs sm:text-sm rounded-lg border border-gray-500/30 hover:border-gray-400/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500/50"
        >
          {isExpanded ? '↑ Show less' : '↓ Show more'}
        </button>
      )}
    </section>
  );
}
