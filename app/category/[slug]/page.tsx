'use client';

import CategoryContent from './components/CategoryContent';

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  return <CategoryContent params={params} />;
}