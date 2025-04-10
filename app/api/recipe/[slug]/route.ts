import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  const slug = await Promise.resolve(params.slug);
  
  try {
    const recipe = await prisma.$transaction(async (tx) => {
      return await tx.recipe.findUnique({
        where: {
          slug: slug
        },
        include: {
          category: {
            select: {
              id: true,
              name: true,
              recipes: {
                where: {
                  NOT: {
                    slug: slug
                  }
                },
                take: 3,
                select: {
                  id: true,
                  title: true,
                  imageUrl: true,
                  preparationTime: true,
                  cookingTime: true,
                  difficulty: true,
                  slug: true,
                  category: {
                    select: {
                      name: true
                    }
                  }
                }
              }
            }
          },
          author: {
            select: {
              id: true,
              name: true,
              avatar: true,
              role: true
            }
          }
        }
      });
    }, {
      maxWait: 5000,
      timeout: 10000,
      isolationLevel: 'ReadCommitted'
    });

    if (!recipe) {
      return NextResponse.json(
        { error: 'Recipe not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(recipe);
  } catch (error) {
    console.error('Error fetching recipe:', error);
    return NextResponse.json(
      { error: 'Failed to fetch recipe' },
      { status: 500 }
    );
  }
}