import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const count = await prisma.recipe.count();
    const skip = Math.floor(Math.random() * count);
    
    const recipe = await prisma.recipe.findFirst({
      skip: skip,
      select: {
        slug: true
      }
    });

    if (!recipe) {
      return NextResponse.redirect(new URL('/', process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'));
    }

    const recipeUrl = new URL(`/receita/${recipe.slug}`, process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000');
    return NextResponse.redirect(recipeUrl);
  } catch (error) {
    console.error('Error fetching random recipe:', error);
    return NextResponse.redirect(new URL('/', process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'));
  }
}