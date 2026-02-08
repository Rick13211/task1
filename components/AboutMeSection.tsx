'use client';
import { useState } from 'react';
import { AboutMe } from './types';

interface AboutMeSectionProps {
  aboutMe: AboutMe[] | undefined;
}

export default function AboutMeSection({ aboutMe }: AboutMeSectionProps) {
  const [showFullAbout, setShowFullAbout] = useState(false);

  if (!aboutMe || aboutMe.length === 0) return null;

  return (
    <section className="mb-4 sm:mb-6 p-4 sm:p-6 bg-white/5 backdrop-blur-lg rounded-xl sm:rounded-2xl border border-white/10 shadow-xl hover:bg-white/10 transition-all duration-300">
      <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-5 text-white border-b border-gray-500/30 pb-2 sm:pb-3">
        About Me
      </h3>
      <p className="text-xs sm:text-sm text-gray-200/90 leading-relaxed whitespace-pre-line">
        {showFullAbout
          ? aboutMe[0].content
          : `${aboutMe[0].content.substring(0, 300)}${aboutMe[0].content.length > 300 ? '...' : ''}`}
      </p>
      {aboutMe[0].content.length > 300 && (
        <button
          onClick={() => setShowFullAbout(!showFullAbout)}
          className="mt-3 sm:mt-4 px-3 sm:px-4 py-2 bg-gray-700/40 hover:bg-gray-600/50 text-gray-200 hover:text-white font-medium text-xs sm:text-sm rounded-lg border border-gray-500/30 hover:border-gray-400/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500/50 w-full sm:w-auto"
        >
          {showFullAbout ? '↑ Show less' : '↓ Show more'}
        </button>
      )}
    </section>
  );
}
