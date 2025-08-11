import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const recipes = await prisma.recipe.findMany({
      select: {
        id: true,
        title: true,
        imageUrl: true,
        preparationTime: true,
        cookingTime: true,
        difficulty: true,
        slug: true,
        tips: true,
        category: {
          select: {
            name: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    const formattedRecipes = recipes.map(recipe => ({
      id: recipe.id,
      title: recipe.title,
      imageUrl: recipe.imageUrl,
      preparationTime: recipe.preparationTime,
      cookingTime: recipe.cookingTime,
      difficulty: recipe.difficulty,
      slug: recipe.slug,
      tips: recipe.tips || '',  // Provide default empty string if null
      categoryName: recipe.category?.name
    }));

    return NextResponse.json(formattedRecipes);
  } catch (error) {
    console.error('Error fetching recipes:', error);
    return NextResponse.json(
      { error: 'Failed to fetch recipes' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await prisma.$connect();
    
    const data = await request.json();
    
    // Validate required fields
    if (!data.title) {
      return NextResponse.json(
        { error: 'Title is required' },
        { status: 400 }
      );
    }

    if (!data.categoryId) {
      return NextResponse.json(
        { error: 'Category is required' },
        { status: 400 }
      );
    }

    if (!data.authorId) {
      return NextResponse.json(
        { error: 'Author is required' },
        { status: 400 }
      );
    }

    const recipe = await prisma.recipe.create({
      data: {
        title: String(data.title),
        description: String(data.description || ''),
        //meta_description: String(data.metaDescription || 'Não fornecido'), // Use the database column name
        imageUrl: data.imageUrl ? String(data.imageUrl) : null,
        ingredients: Array.isArray(data.ingredients) ? data.ingredients.filter(Boolean) : [],
        steps: Array.isArray(data.steps) ? data.steps.filter(Boolean) : [],
        preparationTime: Number(data.preparationTime),
        cookingTime: Number(data.cookingTime),
        servings: Number(data.servings),
        difficulty: String(data.difficulty),
        calories: Number(data.calories),
        proteins: Number(data.proteins),
        carbohydrates: Number(data.carbohydrates),
        categoryId: Number(data.categoryId),
        tips: data.tips || '',
        isAirfryer: data.isAirfryer,
        authorId: Number(data.authorId), // Use the selected authorId
        slug: String(data.title)
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^\w\s-]/g, '')
          .replace(/\s+/g, '-')
          .replace(/--+/g, '-')
          .trim(),
        recipeExtra: {
          create: {
            faq: data.faq || '',
            conteudo: '',
          }
        },
      }
    });

    return NextResponse.json(recipe);
  } catch (error) {
    // Log the detailed error
    console.error('Detailed error:', error);
    
    // Return more specific error message
    return NextResponse.json(
      { 
        error: 'Failed to create recipe',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}