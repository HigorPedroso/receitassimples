import Link from 'next/link';
import prisma from '@/lib/prisma';
import { getTotalPageViews } from '@/lib/analytics';

async function getRecipesCount() {
  try {
    const count = await prisma.recipe.count();
    return count;
  } catch (error) {
    console.error('Error fetching recipes count:', error);
    return 0;
  }
}

async function getCategoriesCount() {
  try {
    const count = await prisma.category.count();
    return count;
  } catch (error) {
    console.error('Error fetching categories count:', error);
    return 0;
  }
}

async function getTotalRecipeViews() {
  try {
    const totalViews = await prisma.recipeView.count();
    return totalViews;
  } catch (error) {
    console.error('Error fetching total views:', error);
    return 0;
  }
}

export default async function AdminDashboard() {
  const totalRecipes = await getRecipesCount();
  const totalCategories = await getCategoriesCount();
  const totalViews = await getTotalRecipeViews();

  function formatNumber(num: number): string {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  }

  return (
    <div className="h-full">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard Overview</h1>
        <Link 
          href="/admin/recipes/create" 
          className="bg-[#ff4800] text-white px-6 py-2 rounded-lg hover:bg-[#ff4800]/90 flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Create Recipe
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Stats Cards */}
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-gray-500 text-sm">Total de Receitas</h3>
          <p className="text-3xl font-bold">{totalRecipes}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-gray-500 text-sm">Total de categorias</h3>
          <p className="text-3xl font-bold">{totalCategories}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-gray-500 text-sm">Total Users</h3>
          <p className="text-3xl font-bold">1.2k</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-gray-500 text-sm">Total Views</h3>
          <p className="text-3xl font-bold">{formatNumber(totalViews)}</p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Recent Activity and Quick Actions sections remain the same */}
      </div>
    </div>
  );
}