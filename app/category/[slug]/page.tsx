'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Pagination from '@/components/Pagination';
import CategoryContent from './components/CategoryContent';

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  return <CategoryContent params={params} />;
}