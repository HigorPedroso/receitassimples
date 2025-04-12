import { Recipe } from '@prisma/client';
import { MetadataRoute } from 'next'

async function getAllRecipes() {
  try {
    const baseUrl = process.env.NODE_ENV === 'production'
      ? 'https://www.receitassimplesonline.com.br'
      : 'http://localhost:3000';
    
    const response = await fetch(`${baseUrl}/api/recipes`, {
      cache: 'no-store'
    });
    
    if (!response.ok) return [];
    return response.json();
  } catch (error) {
    console.error('Error fetching recipes for sitemap:', error);
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NODE_ENV === 'production'
    ? 'https://www.receitassimplesonline.com.br'
    : 'http://localhost:3000';

  // Get all recipes
  const recipes = await getAllRecipes();

  // Static routes
  const staticRoutes = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/sobre`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contato`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];

  // Recipe routes
  const recipeRoutes = recipes.map((recipe: Recipe) => ({
    url: `${baseUrl}/receita/${recipe.slug}`,
    lastModified: new Date(recipe.updatedAt || recipe.createdAt),
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  return [...staticRoutes, ...recipeRoutes];
}