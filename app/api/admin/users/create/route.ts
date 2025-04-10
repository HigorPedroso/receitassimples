import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const hashedPassword = await bcrypt.hash(body.password, 10);

    const user = await prisma.$connect().then(() => 
      prisma.author.create({
        data: {
          name: body.name,
          email: body.email,
          password: hashedPassword,
          role: body.role || 'author',
          avatar: body.avatar || null,
          status: body.status || 'active',
        },
      })
    );

    return NextResponse.json(user);
  } catch (error) {
    console.error('Error creating user:', error);
    return NextResponse.json({ error: 'Failed to create user' }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}