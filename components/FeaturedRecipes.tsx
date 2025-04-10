'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const featuredRecipes = [
  {
    id: 1,
    title: 'Quinoa Buddha Bowl',
    description: 'A healthy and colorful bowl packed with nutrients',
    cookTime: '25 min',
    difficulty: 'Easy',
    rating: 4.8,
    image: '/images/quinoa.jpg'
  },
  {
    id: 2,
    title: 'Mushroom Risotto',
    description: 'Creamy Italian risotto with wild mushrooms',
    cookTime: '35 min',
    difficulty: 'Medium',
    rating: 4.9,
    image: '/images/risotto.jpg'
  },
  {
    id: 3,
    title: 'Berry Smoothie Bowl',
    description: 'Fresh and energizing breakfast bowl',
    cookTime: '10 min',
    difficulty: 'Easy',
    rating: 4.7,
    image: '/images/berry.jpg'
  },
  {
    id: 4,
    title: 'Chicken Stir Fry',
    description: 'Quick and healthy Asian-inspired dish',
    cookTime: '20 min',
    difficulty: 'Easy',
    rating: 4.6,
    image: '/images/chicken-fry.jpg'
  },
  {
    id: 5,
    title: 'Chocolate Lava Cake',
    description: 'Decadent dessert with molten center',
    cookTime: '18 min',
    difficulty: 'Medium',
    rating: 4.9,
    image: '/images/chocolate-lava.jpg'
  },
  {
    id: 6,
    title: 'Mediterranean Salad',
    description: 'Fresh and light salad with feta cheese',
    cookTime: '15 min',
    difficulty: 'Easy',
    rating: 4.5,
    image: '/images/mediterran.jpg'
  }
];

export default function FeaturedRecipes() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  }, []);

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
            featuredRecipes.map((recipe) => (
              <div key={recipe.id} className="bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 hover:bg-[#ff4800] transition-all duration-300 group">
                <div className="relative h-64">
                  <Image
                    src={recipe.image}
                    alt={recipe.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-semibold text-[#ff4800] group-hover:text-white transition-colors">{recipe.title}</h3>
                  <p className="text-gray-600 group-hover:text-white/90 mt-2 transition-colors">{recipe.description}</p>
                  <div className="flex justify-between mt-4 text-sm text-gray-500 group-hover:text-white/80 transition-colors">
                    <span>{recipe.cookTime}</span>
                    <span>{recipe.difficulty}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}