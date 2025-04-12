import { MetadataRoute } from 'next';
import prisma from '@/lib/prisma';

async function getAllRecipes() {
  try {
    const recipes = await prisma.recipe.findMany({
      select: {
        slug: true,
        updatedAt: true,
        createdAt: true,
      }
    });
    return recipes;
  } catch (error) {
    console.error('Error fetching recipes for sitemap:', error);
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NODE_ENV === 'production'
    ? 'https://www.receitassimplesonline.com.br'
    : 'http://localhost:3000';

  const recipes = await getAllRecipes();

  const routes = [
    {
      url: baseUrl,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/sobre`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/contato`,
      lastModified: new Date(),
    },
    ...recipes.map((recipe) => ({
      url: `${baseUrl}/receita/${recipe.slug}`,
      lastModified: new Date(recipe.updatedAt || recipe.createdAt),
    }))
  ];

  return routes;
}