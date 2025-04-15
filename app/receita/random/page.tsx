'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Loading from '../[slug]/loading';

export default function RandomRecipe() {
  const router = useRouter();

  useEffect(() => {
    async function getRandomRecipe() {
      try {
        const response = await fetch('/api/random-recipe');
        const data = await response.json();
        if (data.slug) {
          router.push(`/receita/${data.slug}`);
        } else {
          router.push('/');
        }
      } catch (error) {
        console.error('Error fetching random recipe:', error);
        router.push('/');
      }
    }

    getRandomRecipe();
  }, [router]);

  return <Loading />;
}