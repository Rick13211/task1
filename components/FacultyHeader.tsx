'use client';
import { Profile } from './types';

interface FacultyHeaderProps {
  profile: Profile;
}

export default function FacultyHeader({ profile }: FacultyHeaderProps) {
  return (
    <header className="mb-6 sm:mb-8 p-4 sm:p-6 md:p-8 bg-white/10 backdrop-blur-xl rounded-2xl sm:rounded-3xl border border-white/20 shadow-2xl">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 sm:mb-3 break-words">
        {profile.name}
      </h1>
      <p className="text-lg sm:text-xl text-gray-200 mt-2 font-medium">{profile.designation}</p>
      <p className="text-sm sm:text-md text-gray-300/80 mt-1">{profile.department}</p>
      <p className="text-sm sm:text-md text-gray-200 mt-3">
        <span className="text-gray-400/70">Email:</span>{' '}
        <a
          href={`mailto:${profile.email}`}
          className="text-blue-400 hover:text-blue-300 transition-colors underline decoration-blue-500/50 break-all"
        >
          {profile.email}
        </a>
      </p>
      {profile.research_interest && (
        <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-white/5 rounded-xl border border-gray-500/20">
          <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
            <span className="font-semibold text-gray-300">🔬 Research Interests:</span>
            <span className="text-gray-300/90 ml-2">{profile.research_interest}</span>
          </p>
        </div>
      )}
    </header>
  );
}
