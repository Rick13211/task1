'use client';
import { useState } from 'react';
import { Education } from '@/components/types';

interface EducationSectionProps {
  items: Education[] | undefined;
}

export default function EducationSection({ items }: EducationSectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!items || items.length === 0) return null;

  const displayItems = isExpanded ? items : items.slice(0, 4);
  const hasMore = items.length > 4;

  return (
    <section className="mb-6 p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 shadow-xl hover:bg-white/10 transition-all duration-300">
      <h3 className="text-2xl font-bold mb-5 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 border-b border-purple-500/30 pb-3">
        Education
      </h3>
      <ul className="space-y-4">
        {displayItems.map((item, index) => (
          <li
            key={index}
            className={`text-sm leading-relaxed p-4 bg-white/5 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-16 overflow-hidden opacity-50' : ''
              }`}
          >
            <p className="font-semibold text-purple-200 text-base">
              {item.certification} - {item.specialization}
            </p>
            <p className="text-purple-300/80 mt-1">{item.institution}</p>
            <p className="text-xs text-purple-400/60 mt-1">{item.passing_year}</p>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-4 w-full px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 hover:from-purple-500/30 hover:to-pink-500/30 text-purple-300 hover:text-purple-200 font-medium text-sm rounded-lg border border-purple-500/30 hover:border-purple-400/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
        >
          {isExpanded ? '↑ Show less' : '↓ Show more'}
        </button>
      )}
    </section>
  );
}
