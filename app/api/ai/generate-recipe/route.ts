import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { title } = body;

  if (!title) {
    return NextResponse.json(
      { error: "Título é obrigatório." },
      { status: 400 }
    );
  }

  try {
    const model = genAI.getGenerativeModel({
      model: "models/gemini-2.0-flash",
    });

    const prompt = `Você é um especialista em culinária com foco em SEO e viralização no Google Discover. Com base apenas no título abaixo, gere todos os campos de uma receita completa e envolvente.

A resposta **deve estar apenas em JSON** e entre três crases (\`\`\`). Não inclua explicações ou comentários fora do JSON.

Título: ${title}

O formato exato da resposta JSON deve conter os seguintes campos, todos obrigatórios:

- title: o título da receita, focado em SEO e Google Discover.
- description: texto otimizado para SEO e Google Discover, que apresente a receita com uma introdução envolvente e criativa, conte curiosidades, histórias, origem ou fatos surpreendentes sobre o prato, utilize linguagem persuasiva e emocional, destaque benefícios,  contexto cultural e motivos para preparar a receita hoje. Separe o texto em títulos h2, h3, h4, h5 e listas HTML sempre que possível para facilitar a leitura e escaneabilidade. Use HTML para destacar trechos importantes e garanta que o texto seja único, original e cativante
- ingredients: lista com todos os ingredientes usados, em formato de array.
- steps: lista com todas as etapas do modo de preparo, em formato de array.
- calories: número total de calorias.
- carbohydrates: quantidade de carboidratos (em gramas).
- proteins: quantidade de proteínas (em gramas).
- preparationTime: tempo total de preparo.
- servings: número de porções que a receita rende.
- isAirfryer: true se a receita for feita na Airfryer, senão false.
- faq: um campo chamado \`faq\` com perguntas frequentes sobre a receita, iniciando com a tag HTML <b>(Emoji) Perguntas Frequentes:</b>
- tips: um campo chamado \`tips\` com o conteúdo de uma dica especial e prática para melhorar a receita, iniciando com a tag HTML <b>(Emoji)Dica Especial:</b> e sugestão de harmonização ideal, iniciando com a tag HTML <b>(Emoji)Harmonização Ideal:</b>
O formato da resposta deve seguir exatamente esta estrutura:

\`\`\`json
{
  "title": "Título aqui..."
  "description": "Texto aqui em html...",
  "ingredients": ["item 1", "item 2"],
  "steps": ["passo 1", "passo 2"],
  "calories": "000",
  "carbohydrates": "00",
  "proteins": "00",
  "preparationTime": "00",
  "servings": "2",
  "isAirfryer": false,
  "faq": "<b>Perguntas Frequentes:</b> Texto aqui em html...",
  "tips": "<b>(Emoji) Dica Especial:</b> Texto aqui..., <b>(Emoji) Harmonização Ideal:</b> Texto aqui...",
}
\`\`\`
`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    const jsonMatch = responseText.match(/```json([\s\S]*?)```/);
    const jsonText = jsonMatch ? jsonMatch[1].trim() : responseText;

    const sanitizedText = jsonText
      .replace(/\\n/g, "\\\\n") // escapa quebras de linha
      .replace(/\\r/g, "\\\\r")
      .replace(/\\t/g, "\\\\t")
      .replace(/[\u0000-\u001F\u007F-\u009F]/g, ""); // remove caracteres de controle

    const recipeData = JSON.parse(sanitizedText);

    // Converte \n para <br> apenas fora de listas HTML
    function convertNewlinesSmart(str: string) {
      // Se não tem lista, substitui tudo normalmente
      if (!str.includes('<ul') && !str.includes('<ol')) {
        return str.replace(/\\n/g, '<br>');
      }
      // Se tem lista, processa por blocos
      return str.replace(/(<ul[\s\S]*?<\/ul>|<ol[\s\S]*?<\/ol>)/g, (listBlock) => {
        // Mantém bloco de lista sem alteração
        return listBlock.replace(/\\n/g, '');
      }).replace(/\\n/g, '<br>');
    }

    function convertFields(obj: Record<string, unknown>) {
      for (const key in obj) {
        if (typeof obj[key] === "string") {
          obj[key] = convertNewlinesSmart(obj[key] as string);
        }
      }
      return obj;
    }
    const recipeDataBr = convertFields(recipeData);

    console.log(recipeDataBr)

    return NextResponse.json(recipeDataBr);
  } catch (err) {
    console.error("Erro ao gerar com IA:", err);
    return NextResponse.json(
      { error: "Erro ao gerar receita com IA." },
      { status: 500 }
    );
  }
}
