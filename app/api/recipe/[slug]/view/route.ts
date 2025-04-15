import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(
  request: NextRequest,
  context: { params: { slug: string } }
) {
  try {
    const ip = request.headers.get('x-forwarded-for') || 'unknown';
    const recipe = await prisma.recipe.findUnique({
      where: { slug: context.params.slug }
    });

    if (!recipe) {
      return new NextResponse(
        JSON.stringify({ message: 'Recipe not found' }),
        { status: 404 }
      );
    }

    const view = await prisma.recipeView.upsert({
      where: {
        ip_recipeId: {
          ip,
          recipeId: recipe.id
        }
      },
      update: {},
      create: {
        ip,
        recipeId: recipe.id
      }
    });

    const viewCount = await prisma.recipeView.count({
      where: { recipeId: recipe.id }
    });

    return new NextResponse(
      JSON.stringify({ views: viewCount }),
      { status: 200 }
    );
  } catch (error) {
    return new NextResponse(
      JSON.stringify({ message: 'Error recording view' }),
      { status: 500 }
    );
  }
}