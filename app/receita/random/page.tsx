import { permanentRedirect } from 'next/navigation';
import prisma from '@/lib/prisma';

export default async function RandomRecipe() {
  try {
    // Get total count of recipes
    const count = await prisma.recipe.count();

    // Get a random skip value
    const skip = Math.floor(Math.random() * count);

    // Get a random recipe
    const recipe = await prisma.recipe.findFirst({
      skip: skip,
      select: {
        slug: true
      }
    });

    if (!recipe) {
      permanentRedirect('/');
    }

    // Redirect to the random recipe
    permanentRedirect(`/receita/${recipe.slug}`);
  } catch (error) {
    console.error('Error fetching random recipe:', error);
    permanentRedirect('/');
  }
}