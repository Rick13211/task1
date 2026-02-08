'use client';
import { useState } from 'react';
import { JournalPaper } from '../types';

interface JournalPapersSectionProps {
  items: JournalPaper[] | undefined;
}

export default function JournalPapersSection({ items }: JournalPapersSectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!items || items.length === 0) return null;

  const displayItems = isExpanded ? items : items.slice(0, 4);
  const hasMore = items.length > 4;

  return (
    <section className="mb-4 sm:mb-6 p-4 sm:p-6 bg-white/5 backdrop-blur-lg rounded-xl sm:rounded-2xl border border-white/10 shadow-xl hover:bg-white/10 transition-all duration-300">
      <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-5 text-white border-b border-gray-500/30 pb-2 sm:pb-3">
        Journal Papers
      </h3>
      <ul className="space-y-3 sm:space-y-4">
        {displayItems.map((item, index) => (
          <li
            key={index}
            className={`text-xs sm:text-sm leading-relaxed p-3 sm:p-4 bg-white/5 rounded-lg sm:rounded-xl border-l-4 border-gray-500/50 hover:border-gray-400/70 hover:bg-white/10 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-14 sm:max-h-16 overflow-hidden opacity-50' : ''
              }`}
          >
            <p className="font-semibold text-gray-100 text-sm sm:text-base leading-snug break-words">{item.title}</p>
            <p className="text-gray-300/70 text-xs mt-2 break-words">{item.authors}</p>
            <p className="text-gray-300/80 text-xs mt-1">
              {item.journal_name}, Vol. {item.volume} ({item.publication_year})
            </p>
            {item.doi_url && (
              <a
                href={item.doi_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-blue-400 hover:text-blue-300 text-xs font-medium underline decoration-blue-500/50 hover:decoration-blue-400 transition-colors break-all"
              >
                📄 DOI Link
              </a>
            )}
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
