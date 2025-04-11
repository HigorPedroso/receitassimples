import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      select: {
        id: true,
        name: true,
        recipes: {
          select: {
            id: true,
          }
        }
      },
      orderBy: {
        name: 'asc'
      }
    }).then(categories => categories.map(category => ({
      id: category.id,
      name: category.name,
      recipe_count: category.recipes.length
    })));

    return NextResponse.json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    return NextResponse.json(
      { error: 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}