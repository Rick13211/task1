'use client';
import { useEffect, useState } from 'react';
import { FacultyData } from '@/components/types';
import FacultyHeader from '@/components/FacultyHeader';
import AboutMeSection from '@/components/AboutMeSection';
import EducationSection from '@/components/sections/EducationSection';
import WorkExperienceSection from '@/components/sections/WorkExperienceSection';
import JournalPapersSection from '@/components/sections/JournalPapersSection';
import ConferencePapersSection from '@/components/sections/ConferencePapersSection';
import {
  PhDCandidatesSection,
  ProjectSupervisionSection,
  TeachingEngagementSection,
  WorkshopsConferencesSection,
  InstituteActivitiesSection,
  DepartmentActivitiesSection,
  ConferenceSessionChairsSection,
  JournalReviewersSection,
  TalksLecturesSection,
} from '@/components/sections/AdditionalSections';
import {
  BookChaptersSection,
  EditedBooksSection,
  TextbooksSection,
  PatentsSection,
  MembershipsSection,
} from '@/components/sections/PublicationsSections';

export default function FacultyDetailsDisplay() {
  const [data, setData] = useState<FacultyData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('https://admin.nitp.ac.in/api/faculty?type=balaji.cs@nitp.ac.in');

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const result: FacultyData = await res.json();
        setData(result);
        console.log(result);

      } catch (err: any) {
        setError(err.message || 'Failed to fetch data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-2 border-gray-400"></div>
          <p className="mt-4 text-gray-200 text-lg">Loading faculty information...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center p-4">
        <div className="bg-red-500/10 backdrop-blur-lg border border-red-500/30 rounded-2xl p-8 max-w-md">
          <h2 className="text-2xl font-bold text-red-400 mb-4">Error Loading Data</h2>
          <p className="text-red-200/80">{error}</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center">
        <p className="text-gray-200">No data available</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black py-6 sm:py-8 md:py-12 px-3 sm:px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <main>
          {/* Faculty Header */}
          <FacultyHeader profile={data.profile} />

          {/* About Me Section */}
          <AboutMeSection aboutMe={data.about_me} />

          {/* Render all sections with show more/less functionality */}
          <EducationSection items={data.education} />
          <WorkExperienceSection items={data.work_experience} />
          <JournalPapersSection items={data.journal_papers} />
          <ConferencePapersSection items={data.conference_papers} />
          <PhDCandidatesSection items={data.phd_candidates} />
          <ProjectSupervisionSection items={data.project_supervision} />
          <TeachingEngagementSection items={data.teaching_engagement} />
          <WorkshopsConferencesSection items={data.workshops_conferences} />
          <InstituteActivitiesSection items={data.institute_activities} />
          <DepartmentActivitiesSection items={data.department_activities} />
          <ConferenceSessionChairsSection items={data.conference_session_chairs} />
          <JournalReviewersSection items={data.international_journal_reviewers} />
          <TalksLecturesSection items={data.talks_and_lectures} />
          <BookChaptersSection items={data.book_chapters} />
          <EditedBooksSection items={data.edited_books} />
          <TextbooksSection items={data.textbooks} />
          <PatentsSection items={data.patents} />
          <MembershipsSection items={data.memberships} />
        </main>
      </div>
    </div>
  );
}
