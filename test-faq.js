const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function testFAQ() {
  try {
    // Buscar uma receita com recipeExtra
    const recipe = await prisma.recipe.findFirst({
      include: {
        recipeExtra: true
      },
      where: {
        recipeExtra: {
          isNot: null
        }
      }
    });

    if (recipe) {
      console.log('Receita encontrada:', recipe.title);
      console.log('RecipeExtra:', recipe.recipeExtra);
    } else {
      console.log('Nenhuma receita com recipeExtra encontrada');
      
      // Listar todas as receitas
      const allRecipes = await prisma.recipe.findMany({
        select: {
          id: true,
          title: true,
          slug: true
        },
        take: 5
      });
      
      console.log('Receitas disponíveis:', allRecipes);
    }
  } catch (error) {
    console.error('Erro:', error);
  } finally {
    await prisma.$disconnect();
  }
}

testFAQ();
