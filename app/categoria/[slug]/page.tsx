'use client';

import { use } from 'react';
import CategoryContent from './components/CategoryContent';

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  return <CategoryContent params={{ slug }} />;
}