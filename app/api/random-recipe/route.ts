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
      return NextResponse.json({ slug: null });
    }

    return NextResponse.json({ slug: recipe.slug });
  } catch (error) {
    console.error('Error fetching random recipe:', error);
    return NextResponse.json({ slug: null });
  }
}