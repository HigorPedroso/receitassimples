'use client';

import { useEffect, useState } from 'react';
import Loading from '../../../components/Loading';
import RecipeCard from '@/components/RecipeCard';

interface Recipe {
  id: number;
  title: string;
  difficulty: string;
  createdAt: string;
  description: string;
  imageUrl: string;
  slug: string;
  preparationTime: number;
  cookingTime: number;
  category: {
    name: string;
  };
}

export default function AirfryerContent() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('newest');
  const [difficulty, setDifficulty] = useState('all');

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const response = await fetch('/api/recipes/airfryer');
        if (!response.ok) throw new Error('Failed to fetch recipes');
        const data = await response.json();
        setRecipes(data);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);

  const filteredAndSortedRecipes = [...recipes]
    .filter(recipe => difficulty === 'all' || recipe.difficulty === difficulty)
    .sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (sortBy === 'oldest') return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      if (sortBy === 'az') return a.title.localeCompare(b.title);
      if (sortBy === 'za') return b.title.localeCompare(a.title);
      return 0;
    });

  if (loading) return <Loading />;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Receitas para Airfryer</h1>
        
        <div className="flex flex-wrap gap-2">
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800]"
          >
            <option value="all">Todas as dificuldades</option>
            <option value="Fácil">Fácil</option>
            <option value="Médio">Médio</option>
            <option value="Difícil">Difícil</option>
          </select>

          <button
            onClick={() => setSortBy('newest')}
            className={`px-3 md:px-4 py-2 rounded-lg border-2 border-[#ff4800] text-sm md:text-base ${
              sortBy === 'newest' ? 'bg-[#ff4800] text-white' : 'bg-white text-[#ff4800]'
            } hover:bg-[#ff4800] hover:text-white transition-colors`}
          >
            Mais recentes ↓
          </button>
          <button
            onClick={() => setSortBy('oldest')}
            className={`px-4 py-2 rounded-lg border-2 border-[#ff4800] ${
              sortBy === 'oldest' ? 'bg-[#ff4800] text-white' : 'bg-white text-[#ff4800]'
            } hover:bg-[#ff4800] hover:text-white transition-colors`}
          >
            Mais antigos ↑
          </button>
          <button
            onClick={() => setSortBy('az')}
            className={`px-4 py-2 rounded-lg border-2 border-[#ff4800] ${
              sortBy === 'az' ? 'bg-[#ff4800] text-white' : 'bg-white text-[#ff4800]'
            } hover:bg-[#ff4800] hover:text-white transition-colors`}
          >
            A-Z
          </button>
          <button
            onClick={() => setSortBy('za')}
            className={`px-4 py-2 rounded-lg border-2 border-[#ff4800] ${
              sortBy === 'za' ? 'bg-[#ff4800] text-white' : 'bg-white text-[#ff4800]'
            } hover:bg-[#ff4800] hover:text-white transition-colors`}
          >
            Z-A
          </button>
        </div>
      </div>

      {filteredAndSortedRecipes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredAndSortedRecipes.map((recipe: Recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <h2 className="text-2xl font-semibold text-gray-600">Nenhuma receita encontrada</h2>
          <p className="text-gray-500 mt-2">Não existem receitas para airfryer no momento.</p>
        </div>
      )}
    </div>
  );
}