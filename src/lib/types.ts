export type Category =
  | 'jobs'
  | 'results'
  | 'admit_cards'
  | 'answer-keys'
  | 'syllabus'
  | 'other_exams'

export interface BaseEntity {
  id: string
  slug: string
  title: string
  postedDate: any // Can be string or Firestore Timestamp
  category: string
}

export interface JobPosting {
  id: string; // Document ID
  slug: string; // The URL slug
  title: string;
  authority: string;
  category: string;
  categories?: string[]; // Multiple categories
  state: string;
  description?: string;
  fullDescription?: string; // HTML content from editor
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
      eligibility?: string; // New field from professional form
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

  createdAt: any; // Can be string or Firestore Timestamp
  postedDate: any; // Can be string or Firestore Timestamp
  status?: 'published' | 'draft' | 'archived';
  isFeatured?: boolean;
  isNew?: boolean;
}


export interface JobResult extends BaseEntity {
  examName: string
  resultDate: any
  detailsUrl: string
  examDate?: any
  conductingAuthority?: string
  examMode?: string
  totalCandidatesAppeared?: number
  totalCandidatesSelected?: number
  cutOff?: { category: string; marks: number }[]
  nextSteps?: { title: string; description: string }[]
}

export interface AdmitCard extends BaseEntity {
  examName: string
  releaseDate: any
  downloadUrl: string
  examDate?: any
}

export interface AnswerKey extends BaseEntity {
  examName: string
  description: string
  releaseDate: any
  downloadUrl: string
  examDate?: any
}

export interface Syllabus extends BaseEntity {
  examName: string
  description: string
  downloadUrl: string
}

export interface OtherExam extends BaseEntity {
  authority: string;
  description: string;
  detailsUrl: string;
  examDate: any;
  type: 'Scholarship' | 'Entrance Exam';
}

export interface BreakingNews {
  id: string
  title: string
  content: string
  publicationDate: any
  priority?: number
  url?: string
  relatedEntityType?: 'jobs' | 'results' | 'admit_cards' | 'answer-keys' | 'syllabus' | 'other_exams'
  relatedEntityId?: string
}

export interface PortalItem {
  id: string
  title: string
  category: Category
  publishDate: any
  description?: string
  link: string
  organization?: string
  location?: string
}

export interface Scholarship extends BaseEntity {
  authority: string;
  description: string;
  lastDate: any;
  amount?: string;
  eligibility?: string;
}

export type SearchResult = {
  id: string;
  title: string;
  url: string;
  category: 'Job' | 'Result' | 'Admit Card' | 'Answer Key' | 'Syllabus' | 'Other Exam' | 'Scholarship';
  date: any;
};
