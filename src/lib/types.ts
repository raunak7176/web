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
  postedDate: string // Generic date field
  category: string
}

export interface JobPosting {
  id: string; // The URL slug, used as document ID
  title: string;
  authority: string;
  category: string;
  state: string;
  description?: string;
  applicationMode?: 'Online' | 'Offline';
  
  importantDates: {
    title: string;
    date: string;
    highlight?: boolean;
  }[];

  eligibility?: {
    minAge?: number;
    maxAge?: number;
    relaxation?: string;
    qualification: string;
    extra?: string;
  };

  applicationFee?: {
    category: string;
    fee: number | 'Free' | string;
  }[];

  vacancy?: {
    total?: number;
    posts?: {
      name: string;
      count: number;
    }[];
    categoryWise?: {
      category: string;
      count: number;
    }[];
  };
  
  documents?: {
    name: string;
    desc?: string;
  }[];

  whoCanApply?: string;
  howToApply?: string[];
  selectionProcess?: string[];
  
  importantLinks: {
    title: string;
    url: string;
  }[];

  createdAt: string;
  status?: 'published' | 'draft' | 'archived';
  isFeatured?: boolean;
  isNew?: boolean;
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
