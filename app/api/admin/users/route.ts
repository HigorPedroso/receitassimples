import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const authors = await prisma.author.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        avatar: true,
        status: true,
        recipes: {
          select: {
            id: true,
          },
        },
        createdAt: true,
        updatedAt: true,
      },
    });

    const formattedAuthors = authors.map(author => ({
      id: author.id,
      name: author.name,
      email: author.email,
      role: author.role,
      avatar: author.avatar,
      recipesCount: author.recipes.length,
      lastActive: author.updatedAt ? new Date(author.updatedAt).toLocaleDateString() : 'Never',
      status: author.status,
    }));

    return NextResponse.json(formattedAuthors);
  } catch (error) {
    console.error('Failed to fetch authors:', error);
    return NextResponse.json({ error: 'Failed to fetch authors' }, { status: 500 });
  }
}