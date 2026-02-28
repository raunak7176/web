
export type Category = 'jobs' | 'results' | 'admit_cards' | 'answer_keys' | 'syllabus' | 'scholarships';

export interface PortalItem {
  id: string;
  title: string;
  category: Category;
  publishDate: string;
  description?: string;
  link: string;
  organization?: string;
  location?: string;
}

export interface BreakingNews {
  id: string;
  text: string;
  link?: string;
  timestamp: string;
}
