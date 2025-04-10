'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import CategoriesSection from './CategoriesSection';

interface Recipe {
  id: number;
  title: string;
  slug: string;  // Add slug to interface
  imageUrl: string;
  preparationTime: number;
  cookingTime: number;
  difficulty: string;
}

export default function RecipeCarousel() {
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  
  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const response = await fetch('/api/recipes');
        if (!response.ok) throw new Error('Failed to fetch recipes');
        const data = await response.json();
        // Shuffle the recipes array
        const shuffledRecipes = [...data].sort(() => Math.random() - 0.5);
        setRecipes(shuffledRecipes);
      } catch (error) {
        console.error('Error fetching recipes:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);

  const totalSlides = recipes.length;
  const slidesPerView = 3;

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => {
      const nextIndex = prevIndex + 1;
      return nextIndex >= totalSlides - slidesPerView + 1 ? 0 : nextIndex;
    });
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => {
      const nextIndex = prevIndex - 1;
      return nextIndex < 0 ? totalSlides - slidesPerView : nextIndex;
    });
  };

  const translateDifficulty = (difficulty: string) => {
    const translations: { [key: string]: string } = {
      'easy': 'Fácil',
      'medium': 'Médio',
      'hard': 'Difícil'
    };
    return translations[difficulty.toLowerCase()] || difficulty;
  };

  return (
    <>
      <div className="relative max-w-6xl mx-auto px-4 py-8">
        <div className="relative group">
          <button 
            onClick={prevSlide}
            className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg hover:bg-primary/10 p-3 rounded-full transition-all duration-200 border border-primary"
          >
            <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="overflow-hidden px-2">
            <div 
              className="flex transition-transform duration-300 ease-in-out py-4"
              style={{ transform: `translateX(-${currentIndex * 33.33}%)` }}
            >
              {loading ? (
                [...Array(6)].map((_, index) => (
                  <div key={index} className="w-1/3 flex-shrink-0 px-4">
                    <div className="bg-white rounded-lg shadow-md overflow-hidden">
                      <div className="relative h-48 bg-gray-200 animate-pulse flex items-center justify-center">
                        <Image
                          src="/images/logo.png"
                          alt="Receitas Simples Logo"
                          width={64}
                          height={64}
                          className="opacity-30"
                        />
                      </div>
                      <div className="p-4">
                        <div className="h-6 bg-gray-200 rounded animate-pulse mb-4" />
                        <div className="flex justify-between mt-2">
                          <div className="h-4 w-16 bg-gray-200 rounded animate-pulse" />
                          <div className="h-4 w-16 bg-gray-200 rounded animate-pulse" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                recipes.map((recipe) => (
                  <div key={recipe.id} className="w-1/3 flex-shrink-0 px-4">
                    <Link href={`/receita/${recipe.slug}`} className="block h-full">
                      <div className="bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 hover:bg-[#ff4800] transition-all cursor-pointer hover:text-white h-full flex flex-col">
                        <div className="relative h-48">
                          <Image
                            src={recipe.imageUrl || '/images/default-recipe.jpg'}
                            alt={recipe.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="p-4 flex flex-col flex-grow">
                          <h3 className="text-lg font-semibold text-primary transition-colors mb-auto">{recipe.title}</h3>
                          <div className="flex justify-between mt-2 text-sm text-gray-600 transition-colors">
                            <span>{recipe.preparationTime + recipe.cookingTime} min</span>
                            <span>{translateDifficulty(recipe.difficulty)}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))
              )}
            </div>
          </div>
          <button 
            onClick={nextSlide}
            className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg hover:bg-primary/10 p-3 rounded-full transition-all duration-200 border border-primary"
          >
            <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
      <CategoriesSection />
    </>
  );
}
