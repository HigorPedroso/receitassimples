import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  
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
                take: 6,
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
          },
          recipeExtra: true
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

export async function PUT(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  
  try {
    const data = await request.json();

    const recipe = await prisma.recipe.update({
      where: { slug: slug },
      data: {
        title: data.title,
        description: data.description,
        imageUrl: data.imageUrl,
        ingredients: data.ingredients,
        steps: data.steps,
        preparationTime: data.preparationTime,
        cookingTime: data.cookingTime,
        servings: data.servings,
        difficulty: data.difficulty,
        calories: data.calories,
        proteins: data.proteins,
        carbohydrates: data.carbohydrates,
        categoryId: data.categoryId,
        tips: data.tips,
        isAirfryer: data.isAirfryer,  // Add this line to update isAirfryer
        slug: data.title
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^\w\s-]/g, '')
          .replace(/\s+/g, '-')
          .replace(/--+/g, '-')
          .trim(),
      },
    });

    // Update or create RecipeExtra if FAQ is provided
    if (data.faq !== undefined) {
      await prisma.recipeExtra.upsert({
        where: { slug: slug },
        update: { faq: data.faq },
        create: { 
          slug: slug, 
          faq: data.faq,
          conteudo: ''
        }
      });
    }

    return NextResponse.json(recipe);
  } catch (error) {
    console.error('Error updating recipe:', error);
    return NextResponse.json(
      { error: 'Failed to update recipe' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    
    if (!slug) {
      return NextResponse.json(
        { error: 'Recipe slug is required' },
        { status: 400 }
      );
    }
    
    // Verificar se a receita existe
    const recipe = await prisma.recipe.findUnique({
      where: { slug }
    });
    
    if (!recipe) {
      return NextResponse.json(
        { error: 'Recipe not found' },
        { status: 404 }
      );
    }
    
    // Deletar o RecipeExtra relacionado, se existir
    await prisma.recipeExtra.deleteMany({
      where: { slug }
    });

    // Deletar a receita
    await prisma.recipe.delete({
      where: { slug }
    });

    return NextResponse.json({ 
      message: 'Recipe deleted successfully',
      deletedRecipe: { id: recipe.id, title: recipe.title, slug: recipe.slug }
    });
  } catch (error) {
    console.error('Error deleting recipe:', error);
    return NextResponse.json(
      { 
        error: 'Failed to delete recipe',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}