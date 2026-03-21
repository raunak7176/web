export type Category =
  | 'jobs'
  | 'results'
  | 'admit_cards'
  | 'answer_keys'
  | 'syllabus'
  | 'scholarships'

export interface BaseEntity {
  id: string
  title: string
  postedDate: string
  category: string
}

export interface JobPosting extends BaseEntity {
  organization: string; // Corresponds to user's 'authority'
  description: string;
  location: string; // Corresponds to user's 'state'
  applicationMode?: 'Online' | 'Offline';
  isNew?: boolean;
  isFeatured?: boolean;
  salaryRange?: string;
  selectionProcess?: string[];
  howToApply?: string[] | string;

  importantDates: {
    title: string;
    date: string;
    highlight?: boolean;
  }[];

  eligibility: {
    minAge?: number;
    maxAge?: number;
    relaxation?: string;
    qualification: string;
  };

  applicationFee: {
    category: string;
    fee: number | 'Free';
  }[];

  vacancy: {
    total?: number;
    posts: {
      name: string;
      count: number;
    }[];
  };

  documents?: {
    name: string;
    desc: string;
  }[];

  importantLinks: {
    title: string;
    url: string;
  }[];
}

export interface JobResult extends BaseEntity {
  examName: string
  resultDate: string
  detailsUrl: string
  examDate?: string
  conductingAuthority?: string
  examMode?: string
  totalCandidatesAppeared?: number
  totalCandidatesSelected?: number
  cutOff?: { category: string; marks: number }[]
  nextSteps?: { title: string; description: string }[]
}

export interface AdmitCard extends BaseEntity {
  examName: string
  releaseDate: string
  downloadUrl: string
  examDate?: string
}

export interface AnswerKey extends BaseEntity {
  examName: string
  description: string
  releaseDate: string
  downloadUrl: string
  examDate?: string
}

export interface Syllabus extends BaseEntity {
  examName: string
  description: string
  downloadUrl: string
}

export interface Scholarship extends BaseEntity {
  organization: string
  eligibility: string
  detailsUrl: string
  applicationDeadline: string
}

export interface BreakingNews {
  id: string
  title: string
  content: string
  publicationDate: string
  priority?: number
  url?: string
  relatedEntityType?: 'jobs' | 'results' | 'admit_cards' | 'answer_keys' | 'syllabus' | 'scholarships'
  relatedEntityId?: string
}

export interface PortalItem {
  id: string
  title: string
  category: Category
  publishDate: string
  description?: string
  link: string
  organization?: string
  location?: string
}

export type SearchResult = {
  id: string;
  title: string;
  url: string;
  category: 'Job' | 'Result' | 'Admit Card' | 'Answer Key' | 'Syllabus' | 'Scholarship';
  date: string;
};
