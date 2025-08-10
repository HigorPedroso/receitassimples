import WhatsAppShare from '@/components/WhatsAppShare';

export default function WhatsAppTestPage() {
  // Receita de exemplo para teste
  const sampleRecipe = {
    id: 'test-1',
    title: 'Bolo de Chocolate Delicioso',
    description: 'Um bolo de chocolate úmido e saboroso, perfeito para qualquer ocasião especial.',
    slug: 'bolo-de-chocolate-delicioso',
    imageUrl: '/images/bolo-chocolate.jpg',
    category: {
      name: 'Sobremesas',
    },
    difficulty: 'medium' as 'easy' | 'medium' | 'hard',
    preparationTime: 20,
    cookingTime: 35,
    servings: 8,
    ingredients: [
      '2 xícaras de farinha de trigo',
      '1 xícara de chocolate em pó',
      '2 xícaras de açúcar',
      '1 xícara de óleo',
      '4 ovos',
      '2 xícaras de água fervente'
    ],
    steps: [
      'Pré-aqueça o forno a 180°C e unte uma forma com manteiga.',
      'Em uma tigela, misture todos os ingredientes secos.',
      'Adicione os ingredientes líquidos e misture bem.',
      'Despeje a massa na forma preparada.',
      'Asse por 35 minutos ou até que um palito saia limpo.'
    ]
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Teste do Compartilhamento WhatsApp</h1>
      
      {/* Seção de demonstração */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Receita de Exemplo</h2>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <h3 className="text-lg font-medium">{sampleRecipe.title}</h3>
            <p className="text-gray-600 mb-2">{sampleRecipe.description}</p>
            <div className="text-sm text-gray-500 space-y-1">
              <div>⏱️ Tempo: {sampleRecipe.preparationTime + sampleRecipe.cookingTime} minutos</div>
              <div>👥 Serve: {sampleRecipe.servings} pessoas</div>
              <div>📊 Dificuldade: {sampleRecipe.difficulty === 'easy' ? 'Fácil' : sampleRecipe.difficulty === 'medium' ? 'Médio' : 'Difícil'}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Botões de teste */}
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-3">Botão Inline</h3>
          <div className="max-w-md">
            <WhatsAppShare recipe={sampleRecipe} />
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3">Botão Fixo (canto inferior direito)</h3>
          <p className="text-gray-600 mb-4">
            O botão fixo aparecerá no canto inferior direito da página. Ele é ideal para páginas de receitas
            onde o usuário pode querer compartilhar a qualquer momento durante a leitura.
          </p>
        </div>
      </div>

      {/* Preview da mensagem */}
      <div className="mt-8 bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Preview da Mensagem WhatsApp</h3>
        <div className="bg-white border rounded-lg p-4 font-mono text-sm">
          <div className="whitespace-pre-line">
{`🍽️ *${sampleRecipe.title}* 🍽️

📝 ${sampleRecipe.description}

⏱️ Tempo total: ${sampleRecipe.preparationTime + sampleRecipe.cookingTime} minutos
👥 Serve: ${sampleRecipe.servings} pessoas
📊 Dificuldade: ${sampleRecipe.difficulty === 'easy' ? 'Fácil 😊' : sampleRecipe.difficulty === 'medium' ? 'Médio 🤔' : 'Difícil 😰'}

🔗 Veja a receita completa com passo a passo:
${process.env.NODE_ENV === 'production' ? 'https://www.receitassimplesonline.com.br' : 'http://localhost:3000'}/receita/${sampleRecipe.slug}

#ReceitasSimples #Culinária`}
          </div>
        </div>
      </div>

      {/* Botão fixo para demonstração */}
      <WhatsAppShare recipe={sampleRecipe} isFixed={true} />
    </div>
  );
}
