// TypeScript interfaces for Faculty Data
export interface Profile {
  id: number;
  name: string;
  email: string;
  role: number;
  department: string;
  designation: string;
  ext_no: string;
  research_interest: string;
  image: string;
  cv: string;
  linkedin: string;
  google_scholar: string;
}

export interface AboutMe {
  id: number;
  email: string;
  content: string;
  created_at: string;
  updated_at: string;
}

export interface Education {
  id: string;
  email: string;
  certification: string;
  institution: string;
  passing_year: string;
  specialization: string;
}

export interface WorkExperience {
  id: string;
  email: string;
  work_experiences: string;
  institute: string;
  start_date: string;
  end_date: string | null;
}

export interface JournalPaper {
  id: string;
  email: string;
  authors: string;
  title: string;
  journal_name: string;
  volume: string;
  publication_year: number;
  pages: string;
  journal_quartile: string;
  doi_url: string;
}

export interface ConferencePaper {
  id: string;
  email: string;
  authors: string;
  title: string;
  conference_name: string;
  location: string;
  conference_year: number;
  doi: string;
}

export interface PhDCandidate {
  id: string;
  email: string;
  student_name: string;
  roll_no: string;
  registration_year: number;
  research_area: string;
  current_status: string;
  supervisor_type: string;
}

export interface ProjectSupervision {
  id: string;
  email: string;
  category: string;
  project_title: string;
  student_details: string;
  start_date: string;
  end_date: string;
}

export interface TeachingEngagement {
  id: string;
  email: string;
  semester: string;
  level: string;
  course_number: string;
  course_title: string;
  course_type: string;
  student_count: number;
  years_offered: string;
}

export interface WorkshopConference {
  id: string;
  email: string;
  event_type: string;
  role: string;
  event_name: string;
  sponsored_by: string;
  start_date: string;
  end_date: string;
  participants_count: number;
}

export interface InstituteActivity {
  id: string;
  email: string;
  role_position: string;
  start_date: string;
  end_date: string;
  institute_name: string;
}

export interface DepartmentActivity {
  id: string;
  email: string;
  activity_description: string;
  start_date: string;
  end_date: string;
  institute_name: string;
}

export interface ConferenceSessionChair {
  id: number;
  conference_name: string;
  institute_name: string;
  place: string;
  from_date: string;
  to_date: string;
  email: string;
}

export interface JournalReviewer {
  id: number;
  name: string;
  from_date: string;
  to_date: string | null;
  is_continuing: number;
  email: string;
}

export interface TalkLecture {
  id: number;
  institute_name: string;
  event_name: string;
  topic: string;
  lecture_date: string;
  financed_by: string;
  email: string;
}

export interface BookChapter {
  id: string;
  title: string;
  authors: string;
  book_title: string;
  publisher: string;
  year: number;
}

export interface EditedBook {
  id: string;
  title: string;
  editors: string;
  publisher: string;
  year: number;
}

export interface Textbook {
  id: string;
  title: string;
  authors: string;
  publisher: string;
  year: number;
}

export interface Patent {
  id: string;
  title: string;
  inventors: string;
  patent_number: string;
  year: number;
}

export interface Membership {
  id: string;
  organization: string;
  membership_type: string;
  year: number;
}

export interface FacultyData {
  profile: Profile;
  about_me?: AboutMe[];
  education?: Education[];
  work_experience?: WorkExperience[];
  journal_papers?: JournalPaper[];
  conference_papers?: ConferencePaper[];
  phd_candidates?: PhDCandidate[];
  project_supervision?: ProjectSupervision[];
  teaching_engagement?: TeachingEngagement[];
  workshops_conferences?: WorkshopConference[];
  institute_activities?: InstituteActivity[];
  department_activities?: DepartmentActivity[];
  conference_session_chairs?: ConferenceSessionChair[];
  international_journal_reviewers?: JournalReviewer[];
  talks_and_lectures?: TalkLecture[];
  book_chapters?: BookChapter[];
  edited_books?: EditedBook[];
  textbooks?: Textbook[];
  patents?: Patent[];
  memberships?: Membership[];
}
