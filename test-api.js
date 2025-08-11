const fetch = require('node-fetch');

async function testAPI() {
  try {
    const response = await fetch('http://localhost:3000/api/recipe/macarrao-cremoso-e-rapido-receita-simples-para-o-dia-a-dia-super-facil');
    const data = await response.json();
    
    console.log('Dados da API:');
    console.log('title:', data.title);
    console.log('recipeExtra:', data.recipeExtra);
    
    if (data.recipeExtra && data.recipeExtra.faq) {
      console.log('FAQ encontrado:', data.recipeExtra.faq.substring(0, 100) + '...');
    } else {
      console.log('FAQ não encontrado na resposta da API');
    }
  } catch (error) {
    console.error('Erro ao testar API:', error);
  }
}

testAPI();
