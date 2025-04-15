import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {

    const { slug } = await context.params;  

    const { rating } = await request.json();
    const recipe = await prisma.recipe.findUnique({
      where: { slug: slug }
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
  context: { params: Promise<{ slug: string }> }
) {

  const { slug } = await context.params;

  try {
    const recipe = await prisma.recipe.findUnique({
      where: { slug: slug },
      select: {
        id: true,
        ratings: {
          select: {
            id: true,
            rating: true,
            createdAt: true
          }
        }
      }
    });

    if (!recipe) {
      return new NextResponse(
        JSON.stringify({
          message: 'Recipe not found'
        }),
        {
          status: 404,
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
    }

    const averageRating = recipe.ratings.length > 0
      ? recipe.ratings.reduce((acc, curr) => acc + curr.rating, 0) / recipe.ratings.length
      : 0;

    return new NextResponse(
      JSON.stringify({
        average: Number(averageRating.toFixed(1)),
        total: recipe.ratings.length
      }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
  } catch (error) {
    return new NextResponse(
      JSON.stringify({
        message: 'Internal Server Error',
        error: error instanceof Error ? error.message : String(error)
      }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
  }
}