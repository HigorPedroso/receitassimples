import prisma from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const categoryId = parseInt(id);
    
    const category = await prisma.recipe.findMany({
      where: {
        categoryId: categoryId
      },
      select: {
        id: true,
        title: true,
        description: true,
        imageUrl: true,
        preparationTime: true,
        category: {
          select: {
            id: true,
            name: true
          }
        }
      }
    });

    return NextResponse.json(category);
  } catch (error) {
    console.error('Error details:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}