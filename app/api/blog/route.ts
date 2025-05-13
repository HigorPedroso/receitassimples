import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import slugify from 'slugify';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description, content, imageUrl, authorId } = body;

    const slug = slugify(title, {
      lower: true,
      strict: true,
      remove: /[*+~.()'"!:@]/g,
    });

    const existingPost = await prisma.post.findUnique({
      where: { slug },
    });

    const finalSlug = existingPost
      ? `${slug}-${Math.floor(Math.random() * 1000)}`
      : slug;

    const post = await prisma.post.create({
      data: {
        title,
        slug: finalSlug,
        description,
        content,
        imageUrl,
        authorId: parseInt(authorId),
        published: true,
      },
    });

    return NextResponse.json(post);
  } catch (error) {
    console.error('Error creating post:', error);
    return NextResponse.json(
      { error: 'Failed to create post' },
      { status: 500 }
    );
  }
}