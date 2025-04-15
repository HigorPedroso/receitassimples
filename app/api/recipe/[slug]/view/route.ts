import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;

    const ip = request.headers.get('x-forwarded-for') || 'unknown';
    console.log(ip)
    const recipe = await prisma.recipe.findUnique({
      where: { slug: slug }
    });

    if (!recipe) {
      return new NextResponse(
        JSON.stringify({ message: 'Recipe not found' }),
        { status: 404 }
      );
    };

    const viewCount = await prisma.recipeView.count({
      where: { recipeId: recipe.id }
    });

    return new NextResponse(
      JSON.stringify({ views: viewCount }),
      { status: 200 }
    );
  } catch (error) {
    return new NextResponse(
      JSON.stringify({ message: `${error} Error recording view` }),
      { status: 500 }
    );
  }
}