import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const recipes = await prisma.recipe.findMany({
      where: {
        isAirfryer: true
      },
      include: {
        category: true,
        author: true,
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return NextResponse.json(recipes);
  } catch (error) {
    console.error('Error fetching airfryer recipes:', error);
    return NextResponse.json({ error: 'Failed to fetch recipes' }, { status: 500 });
  }
}