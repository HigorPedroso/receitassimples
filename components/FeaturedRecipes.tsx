'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface Recipe {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  preparationTime: number;
  cookingTime: number;
  difficulty: string;
  slug: string;
  createdAt: string;  // Add createdAt to interface
}

export default function FeaturedRecipes() {
  const [loading, setLoading] = useState(true);
  const [recipes, setRecipes] = useState<Recipe[]>([]);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const response = await fetch('/api/recipes');
        if (!response.ok) throw new Error('Failed to fetch recipes');
        const data = await response.json();
        // Sort by createdAt and get first 6
        const sortedRecipes = [...data]
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
          .slice(0, 6);
        setRecipes(sortedRecipes);
      } catch (error) {
        console.error('Error fetching recipes:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);

  const translateDifficulty = (difficulty: string) => {
    const translations: { [key: string]: string } = {
      'easy': 'Fácil',
      'medium': 'Médio',
      'hard': 'Difícil'
    };
    return translations[difficulty.toLowerCase()] || difficulty;
  };

  return (
    <section className="relative w-full py-12">
      <div className="absolute inset-0 bg-white" />
      <div className="relative max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Receitas em Destaque</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {loading ? (
            [...Array(6)].map((_, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="relative h-64 bg-gray-200 animate-pulse flex items-center justify-center">
                  <Image
                    src="/images/logo.png"
                    alt="Receitas Simples Logo"
                    width={80}
                    height={80}
                    className="opacity-30"
                  />
                </div>
                <div className="p-4">
                  <div className="h-6 bg-gray-200 rounded animate-pulse mb-3" />
                  <div className="h-4 bg-gray-200 rounded animate-pulse w-2/3 mb-3" />
                  <div className="flex justify-between mt-4">
                    <div className="h-4 w-20 bg-gray-200 rounded animate-pulse" />
                    <div className="h-4 w-20 bg-gray-200 rounded animate-pulse" />
                  </div>
                </div>
              </div>
            ))
          ) : (
            recipes.map((recipe) => (
              <Link href={`/receita/${recipe.slug}`} key={recipe.id}>
                <div className="bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 hover:bg-[#ff4800] transition-all duration-300 group h-full">
                  <div className="relative h-64">
                    <Image
                      src={recipe.imageUrl || '/images/default-recipe.jpg'}
                      alt={recipe.title || 'Imagem da receita'}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4 flex flex-col h-[calc(100%-16rem)]">
                    <h3 className="text-xl font-semibold text-[#ff4800] group-hover:text-white transition-colors">{recipe.title}</h3>
                    <p className="text-gray-600 group-hover:text-white/90 mt-2 transition-colors flex-grow">{recipe.description}</p>
                    <div className="flex justify-between mt-4 text-sm text-gray-500 group-hover:text-white/80 transition-colors">
                      <span>{recipe.preparationTime + recipe.cookingTime} min</span>
                      <span>{translateDifficulty(recipe.difficulty)}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </section>
  );
}