import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const { rating } = await request.json();
    const recipe = await prisma.recipe.findUnique({
      where: { slug: params.slug }
    });

    if (!recipe) {
      return NextResponse.json({ error: 'Recipe not found' }, { status: 404 });
    }

    const newRating = await prisma.rating.create({
      data: {
        rating,
        recipeId: recipe.id
      }
    });

    return NextResponse.json(newRating);
  } catch (error) {
    return NextResponse.json({ error: `${error} Error creating rating` }, { status: 500 });
  }
}

export async function GET(
  request: NextRequest,
  context: { params: { slug: string } }
) {
  try {
    const recipe = await prisma.recipe.findUnique({
      where: { slug: context.params.slug },
      include: {
        ratings: true
      }
    });

    if (!recipe) {
      return NextResponse.json({ error: 'Recipe not found' }, { status: 404 });
    }

    const averageRating = recipe.ratings.length > 0
      ? recipe.ratings.reduce((acc, curr) => acc + curr.rating, 0) / recipe.ratings.length
      : 0;

    return NextResponse.json({
      average: averageRating,
      total: recipe.ratings.length
    });
  } catch (error) {
    return NextResponse.json({ error: `${error} Error fetching ratings` }, { status: 500 });
  }
}