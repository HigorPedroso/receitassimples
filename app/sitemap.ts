import { MetadataRoute } from 'next';
import prisma from '@/lib/prisma';

async function getAllRecipes() {
  try {
    const recipes = await prisma.recipe.findMany({
      select: {
        slug: true,
        updatedAt: true,
        createdAt: true,
      },
      orderBy: {
        updatedAt: 'desc',
      },
    });
    return recipes;
  } catch (error) {
    console.error('Error fetching recipes for sitemap:', error);
    return [];
  }
}

async function getAllPosts() {
  try {
    const posts = await prisma.post.findMany({
      where: {
        published: true,
      },
      select: {
        slug: true,
        updatedAt: true,
        createdAt: true,
      },
      orderBy: {
        updatedAt: 'desc',
      },
    });
    return posts;
  } catch (error) {
    console.error('Error fetching posts for sitemap:', error);
    return [];
  }
}

export const dynamic = 'force-dynamic';
export const revalidate = 3600; // Revalidate every hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NODE_ENV === 'production'
    ? 'https://www.receitassimplesonline.com.br'
    : 'http://localhost:3000';

  const [recipes, posts] = await Promise.all([
    getAllRecipes(),
    getAllPosts(),
  ]);

  const routes = [
    {
      url: baseUrl,
      lastModified: new Date().toISOString(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/sobre`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contato`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    ...recipes.map((recipe) => ({
      url: `${baseUrl}/receita/${recipe.slug}`,
      lastModified: new Date(recipe.updatedAt || recipe.createdAt).toISOString(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
    // Adicionando web stories ao sitemap
    ...recipes.map((recipe) => ({
      url: `${baseUrl}/web-stories/${recipe.slug}`,
      lastModified: new Date(recipe.updatedAt || recipe.createdAt).toISOString(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    ...posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.updatedAt || post.createdAt).toISOString(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
  ];

  return routes;
}