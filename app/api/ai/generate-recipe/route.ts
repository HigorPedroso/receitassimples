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
- description: otimizados para SEO e Google Discover, que descreva a receita de forma detalhada e envolvente.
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
  "description": "Texto aqui...",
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

    console.log(recipeData)

    return NextResponse.json(recipeData);
  } catch (err) {
    console.error("Erro ao gerar com IA:", err);
    return NextResponse.json(
      { error: "Erro ao gerar receita com IA." },
      { status: 500 }
    );
  }
}
