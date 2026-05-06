'use client';

import { PortalItem } from '@/lib/types';
import { UpdateCard } from './update-card';

interface PortalCardProps {
  item: PortalItem;
}

export function PortalCard({ item }: PortalCardProps) {
  // Map PortalItem to the structure UpdateCard expects
  const normalizedItem = {
    ...item,
    id: item.id,
    title: item.title,
    organization: item.organization,
    publishDate: item.publishDate,
    link: item.link
  };

  // Map categories to matched colors in UpdateCard
  const categoryMap: Record<string, string> = {
    jobs: 'jobs',
    results: 'results',
    admit_cards: 'admit-cards',
    'answer-keys': 'answer-keys',
    syllabus: 'answer-keys', // Defaulting syllabus to a similar color
    other_exams: 'results',
  };

  return <UpdateCard item={normalizedItem} category={categoryMap[item.category] || item.category} />;
}
