'use client';
import { useState } from 'react';
import { BookChapter, EditedBook, Textbook, Patent, Membership } from '../types';

// Book Chapters Section
export function BookChaptersSection({ items }: { items: BookChapter[] | undefined }) {
  const [isExpanded, setIsExpanded] = useState(false);
  if (!items || items.length === 0) return null;
  const displayItems = isExpanded ? items : items.slice(0, 4);
  const hasMore = items.length > 4;

  return (
    <section className="mb-6 p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 shadow-xl hover:bg-white/10 transition-all duration-300">
      <h3 className="text-2xl font-bold mb-5 text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400 border-b border-red-500/30 pb-3">Book Chapters</h3>
      <ul className="space-y-4">
        {displayItems.map((item, index) => (
          <li key={index} className={`text-sm leading-relaxed p-4 bg-white/5 rounded-xl border-l-4 border-red-500/50 hover:border-red-400/70 hover:bg-white/10 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-16 overflow-hidden opacity-50' : ''}`}>
            <p className="font-semibold text-red-200 text-base leading-snug">{item.title}</p>
            <p className="text-red-300/70 text-xs mt-2">{item.authors}</p>
            <p className="text-red-300/80 text-xs mt-1">In: {item.book_title}</p>
            <p className="text-xs text-red-400/60 mt-1">{item.publisher} ({item.year})</p>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 w-full px-4 py-2 bg-gradient-to-r from-red-500/20 to-orange-500/20 hover:from-red-500/30 hover:to-orange-500/30 text-red-300 hover:text-red-200 font-medium text-sm rounded-lg border border-red-500/30 hover:border-red-400/50 transition-all duration-200">
          {isExpanded ? '↑ Show less' : '↓ Show more'}
        </button>
      )}
    </section>
  );
}

// Edited Books Section
export function EditedBooksSection({ items }: { items: EditedBook[] | undefined }) {
  const [isExpanded, setIsExpanded] = useState(false);
  if (!items || items.length === 0) return null;
  const displayItems = isExpanded ? items : items.slice(0, 4);
  const hasMore = items.length > 4;

  return (
    <section className="mb-6 p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 shadow-xl hover:bg-white/10 transition-all duration-300">
      <h3 className="text-2xl font-bold mb-5 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 border-b border-indigo-500/30 pb-3">Edited Books</h3>
      <ul className="space-y-4">
        {displayItems.map((item, index) => (
          <li key={index} className={`text-sm leading-relaxed p-4 bg-white/5 rounded-xl border border-indigo-500/20 hover:border-indigo-400/40 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-16 overflow-hidden opacity-50' : ''}`}>
            <p className="font-semibold text-indigo-200 text-base">{item.title}</p>
            <p className="text-indigo-300/70 text-xs mt-2">Editors: {item.editors}</p>
            <p className="text-xs text-indigo-400/60 mt-1">{item.publisher} ({item.year})</p>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 w-full px-4 py-2 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 hover:from-indigo-500/30 hover:to-purple-500/30 text-indigo-300 hover:text-indigo-200 font-medium text-sm rounded-lg border border-indigo-500/30 hover:border-indigo-400/50 transition-all duration-200">
          {isExpanded ? '↑ Show less' : '↓ Show more'}
        </button>
      )}
    </section>
  );
}

// Textbooks Section
export function TextbooksSection({ items }: { items: Textbook[] | undefined }) {
  const [isExpanded, setIsExpanded] = useState(false);
  if (!items || items.length === 0) return null;
  const displayItems = isExpanded ? items : items.slice(0, 4);
  const hasMore = items.length > 4;

  return (
    <section className="mb-6 p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 shadow-xl hover:bg-white/10 transition-all duration-300">
      <h3 className="text-2xl font-bold mb-5 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400 border-b border-green-500/30 pb-3">Textbooks</h3>
      <ul className="space-y-4">
        {displayItems.map((item, index) => (
          <li key={index} className={`text-sm leading-relaxed p-4 bg-white/5 rounded-xl border border-green-500/20 hover:border-green-400/40 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-16 overflow-hidden opacity-50' : ''}`}>
            <p className="font-semibold text-green-200 text-base">{item.title}</p>
            <p className="text-green-300/70 text-xs mt-2">Authors: {item.authors}</p>
            <p className="text-xs text-green-400/60 mt-1">{item.publisher} ({item.year})</p>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 w-full px-4 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 hover:from-green-500/30 hover:to-emerald-500/30 text-green-300 hover:text-green-200 font-medium text-sm rounded-lg border border-green-500/30 hover:border-green-400/50 transition-all duration-200">
          {isExpanded ? '↑ Show less' : '↓ Show more'}
        </button>
      )}
    </section>
  );
}

// Patents Section
export function PatentsSection({ items }: { items: Patent[] | undefined }) {
  const [isExpanded, setIsExpanded] = useState(false);
  if (!items || items.length === 0) return null;
  const displayItems = isExpanded ? items : items.slice(0, 4);
  const hasMore = items.length > 4;

  return (
    <section className="mb-6 p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 shadow-xl hover:bg-white/10 transition-all duration-300">
      <h3 className="text-2xl font-bold mb-5 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-400 border-b border-pink-500/30 pb-3">Patents</h3>
      <ul className="space-y-4">
        {displayItems.map((item, index) => (
          <li key={index} className={`text-sm leading-relaxed p-4 bg-white/5 rounded-xl border border-pink-500/20 hover:border-pink-400/40 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-16 overflow-hidden opacity-50' : ''}`}>
            <p className="font-semibold text-pink-200 text-base">{item.title}</p>
            <p className="text-pink-300/80 mt-1">Patent No: {item.patent_number}</p>
            <p className="text-pink-300/70 text-xs mt-2">Inventors: {item.inventors}</p>
            <p className="text-xs text-pink-400/60 mt-1">Year: {item.year}</p>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 w-full px-4 py-2 bg-gradient-to-r from-pink-500/20 to-rose-500/20 hover:from-pink-500/30 hover:to-rose-500/30 text-pink-300 hover:text-pink-200 font-medium text-sm rounded-lg border border-pink-500/30 hover:border-pink-400/50 transition-all duration-200">
          {isExpanded ? '↑ Show less' : '↓ Show more'}
        </button>
      )}
    </section>
  );
}

// Memberships Section
export function MembershipsSection({ items }: { items: Membership[] | undefined }) {
  const [isExpanded, setIsExpanded] = useState(false);
  if (!items || items.length === 0) return null;
  const displayItems = isExpanded ? items : items.slice(0, 4);
  const hasMore = items.length > 4;

  return (
    <section className="mb-6 p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 shadow-xl hover:bg-white/10 transition-all duration-300">
      <h3 className="text-2xl font-bold mb-5 text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400 border-b border-teal-500/30 pb-3">Memberships</h3>
      <ul className="space-y-4">
        {displayItems.map((item, index) => (
          <li key={index} className={`text-sm leading-relaxed p-4 bg-white/5 rounded-xl border border-teal-500/20 hover:border-teal-400/40 transition-all duration-200 ${!isExpanded && index === 3 ? 'max-h-16 overflow-hidden opacity-50' : ''}`}>
            <p className="font-semibold text-teal-200 text-base">{item.organization}</p>
            <p className="text-teal-300/80 mt-1">Type: {item.membership_type}</p>
            <p className="text-xs text-teal-400/60 mt-1">Year: {item.year}</p>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 w-full px-4 py-2 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 hover:from-teal-500/30 hover:to-cyan-500/30 text-teal-300 hover:text-teal-200 font-medium text-sm rounded-lg border border-teal-500/30 hover:border-teal-400/50 transition-all duration-200">
          {isExpanded ? '↑ Show less' : '↓ Show more'}
        </button>
      )}
    </section>
  );
}
