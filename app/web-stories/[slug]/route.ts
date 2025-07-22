import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

async function fetchReceita(slug: string) {
  return await prisma.recipe.findUnique({
    where: { slug },
    include: {
      author: true,
    },
  });
}

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const receita = await fetchReceita(slug);

  if (!receita) {
    return new NextResponse('Receita não encontrada', { status: 404 });
  }

  const ingredientesList =
    Array.isArray(receita.ingredients)
      ? receita.ingredients
      : typeof receita.ingredients === 'string'
        ? (receita.ingredients as string).split('\n')
        : [];

  const stepsList =
    Array.isArray(receita.steps)
      ? receita.steps
      : typeof receita.steps === 'string'
        ? (receita.steps as string).split('\n')
        : [];

  return new NextResponse(
    `<!doctype html>
<html amp lang="pt-BR">
  <head>
    <meta charset="utf-8">
    <title>${receita.title.includes(':') ? receita.title.split(':')[0] : receita.title}</title>
    <link rel="canonical" href="https://www.receitassimplesonline.com.br/web-stories/${slug}" />
    <meta name="viewport" content="width=device-width,minimum-scale=1,initial-scale=1">
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet">

    <!-- AMP runtime script - DEVE SER O PRIMEIRO -->
    <script async src="https://cdn.ampproject.org/v0.js"></script>

    <!-- AMP components - NA ORDEM CORRETA -->
    <script async custom-element="amp-story" src="https://cdn.ampproject.org/v0/amp-story-1.0.js"></script>
    <script async custom-element="amp-story-page-outlink" src="https://cdn.ampproject.org/v0/amp-story-page-outlink-0.1.js"></script>
    
    <!-- Boilerplate AMP obrigatório -->
    <style amp-boilerplate>body{-webkit-animation:-amp-start 8s steps(1,end) 0s 1 normal both;-moz-animation:-amp-start 8s steps(1,end) 0s 1 normal both;-ms-animation:-amp-start 8s steps(1,end) 0s 1 normal both;animation:-amp-start 8s steps(1,end) 0s 1 normal both}@-webkit-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@-moz-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@-ms-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@-o-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}</style>
    <noscript><style amp-boilerplate>body{-webkit-animation:none;-moz-animation:none;-ms-animation:none;animation:none}</style></noscript>
    
    <style amp-custom>
      body { 
        font-family: 'Montserrat', Arial, sans-serif;
        color: #fff;
        margin: 0;
        padding: 0;
      }
      
      /* ===== ESTILOS DA CAPA ===== */
      .capa {
        width: 100vw;
        height: 100vh;
        display: flex;
        flex-direction: column;
        background: #ff7300;
        position: relative;
      }
      
      .capa-titulo-area {
        width: 100%;
        padding: 30px 24px 16px; /* Reduzido o padding */
        text-align: center;
        z-index: 3;
      }
      
      .capa-titulo {
        font-size: 2.0em;  /* Reduzido de 2.5em para 2.0em */
        font-weight: 800;
        line-height: 1.15; /* Ajustado para melhor leitura */
        color: white;
        margin: 0 0 12px;
        text-shadow: 0 2px 6px rgba(0,0,0,0.15);
        max-width: 90%;   /* Garante que o título não fique muito largo */
        margin-left: auto;
        margin-right: auto;
      }
      
      .capa-subtitulo {
        font-size: 1.4em;
        font-weight: 500;
        color: white;
        margin: 0;
        opacity: 0.9;
      }
      
      .capa-imagem-container {
        position: relative;
        flex-grow: 1;
        overflow: hidden;
        width: 100%;
        margin-top: 16px;
      }
      
      .capa-imagem {
        width: 100%;
        height: auto;
        object-fit: contain; /* Alterado de 'cover' para 'contain' para evitar zoom excessivo */
        object-position: center 30%; /* Posiciona a imagem um pouco acima do centro */
        border-top-left-radius: 32px;
        border-top-right-radius: 32px;
      }
      
      .capa-overlay {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        background: linear-gradient(transparent, rgba(255, 70, 0, 0.8));
        height: 100px;
        z-index: 2;
      }
      
      .capa-logo {
        position: absolute;
        bottom: 24px;
        right: 24px;
        background: #fff;
        padding: 8px 12px; /* Reduzido ainda mais para o logo menor */
        border-radius: 24px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      /* ===== PÁGINAS DE CONTEÚDO ===== */
      .pagina-conteudo {
        background: linear-gradient(45deg, #ff6a00 0%, #ff9500 100%);
        height: 100vh;
        width: 100vw;
        position: relative;
        overflow: hidden;
      }
      
      .conteudo-header {
        background: #ff7300;
        padding: 32px 24px 48px;
        border-bottom-left-radius: 32px;
        border-bottom-right-radius: 32px;
        position: relative;
        margin-bottom: 24px;
      }
      
      .conteudo-titulo {
        font-size: 2em;
        font-weight: 700;
        text-align: center;
        margin: 0;
        color: white;
      }
      
      .conteudo-box {
        background: rgba(255, 120, 0, 0.15); /* Mudança de branco para laranja translúcido */
        backdrop-filter: blur(8px); /* Reduzido levemente para dar um efeito mais suave */
        border-radius: 24px;
        padding: 24px;
        margin: 0 16px;
        box-shadow: 0 4px 24px rgba(0,0,0,0.2);
        border: 1px solid rgba(255, 140, 0, 0.25); /* Borda mais laranja */
      }
      
      /* ===== INGREDIENTES ===== */
      .ingredientes-lista {
        list-style: none;
        padding: 0;
        margin: 0;
      }
      
      .ingrediente-item {
        font-size: 1.3em;
        margin-bottom: 16px;
        padding-left: 2em;
        position: relative;
        color: #fff;
      }
      
      .ingrediente-item:before {
        content: '•';
        position: absolute;
        left: 0.8em;
        top: 0.1em;
        color: #ffffff;
        font-size: 1.2em;
        font-weight: bold;
      }
      
      /* ===== MODO DE PREPARO ===== */
      .preparo-lista {
        list-style-type: none; /* Removemos o estilo padrão da lista */
        padding: 0;
        margin: 0;
        counter-reset: preparo-counter; /* Nosso próprio contador */
      }
      
      .preparo-item {
        font-size: 1.2em;
        margin-bottom: 20px;
        padding-left: 2.2em;
        position: relative;
        color: #fff;
        counter-increment: preparo-counter; /* Incrementa nosso contador personalizado */
      }
      
      .preparo-item:before {
        content: counter(preparo-counter); /* Usa nosso contador personalizado */
        position: absolute;
        left: 0;
        top: -2px;
        background: #ff7300;
        color: white;
        width: 1.6em;
        height: 1.6em;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.8em;
        font-weight: bold;
      }
      
      /* ===== PÁGINA FINAL ===== */
      .final-page {
        background: linear-gradient(45deg, #ff6a00 0%, #ff9500 100%);
        height: 100vh;
        width: 100vw;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 32px;
        text-align: center;
      }
      
      .final-title {
        font-size: 2em;
        font-weight: 700;
        margin-bottom: 16px;
      }
      
      .final-message {
        font-size: 1.4em;
        margin-bottom: 32px;
      }
      
      .cta-button {
        background: white;
        color: #ff6a00;
        font-weight: 700;
        font-size: 1.2em;
        padding: 16px 32px;
        border-radius: 32px;
        box-shadow: 0 4px 16px rgba(0,0,0,0.15);
      }
        
    </style>
  </head>
  <body>
    <amp-story
      standalone
      title="${receita.title.includes(':') ? receita.title.split(':')[0] : receita.title}"
      publisher="${receita.author?.name || 'Receitas Simples'}"
      publisher-logo-src="${receita.author?.avatar || '/logo.png'}"
      poster-portrait-src="${receita.imageUrl}"
      auto-advance-after="7s"
    >
      <!-- CAPA IMPACTANTE -->
      <amp-story-page id="cover" auto-advance-after="7s">
        <amp-story-grid-layer template="fill">
          <div class="capa">
            <div class="capa-titulo-area">
              <h1 class="capa-titulo">${receita.title.includes(':') ? receita.title.split(':')[0] : receita.title}</h1>
              <p class="capa-subtitulo">Veja como preparar a receita!</p>
            </div>
            
            <div class="capa-imagem-container">
              <amp-img class="capa-imagem"
                src="${receita.imageUrl}"
                width="720" 
                height="900"
                layout="responsive"
                animate-in="fade-in"
                animate-in-duration="0.8s"
                alt="${receita.title}">
              </amp-img>
              <div class="capa-overlay"></div>
              <div class="capa-logo">
                <amp-img 
                  src="/images/logo.png" 
                  width="100" 
                  height="50" 
                  layout="fixed" 
                  alt="Receita Simples">
                </amp-img>
              </div>
            </div>
          </div>
        </amp-story-grid-layer>
        
        <!-- Botão de fechar (close) que redireciona para a receita - AGORA COMO ÚLTIMO ELEMENTO -->
        <amp-story-page-outlink layout="nodisplay" theme="dark">
          <a href="/receita/${slug}">Ver receita completa</a>
        </amp-story-page-outlink>
      </amp-story-page>

      <!-- DESCRIÇÃO DA RECEITA -->
      <amp-story-page id="descricao" auto-advance-after="7s">
        <amp-story-grid-layer template="fill">
          <div class="pagina-conteudo">
            <div class="conteudo-header">
              <h2 class="conteudo-titulo">Sobre esta Delícia</h2>
            </div>
            
            <div class="conteudo-box" animate-in="fade-in" animate-in-duration="0.6s">
              <p style="font-size: 1.4em; line-height: 1.5; margin-top: 0;">
                ${receita.description.length > 180 ? receita.description.substring(0, 180) + '...' : receita.description}
              </p>
              <p style="font-style: italic; opacity: 0.8; text-align: right; margin-bottom: 0;">
                Tempo de preparo: ${receita.preparationTime || '30 min'}
              </p>
            </div>
          </div>
        </amp-story-grid-layer>
      </amp-story-page>

      <!-- INGREDIENTES -->
      ${(() => {
        // Dividir ingredientes em grupos de 6
        const chunkedIngredientes = [];
        for (let i = 0; i < ingredientesList.length; i += 6) {
          chunkedIngredientes.push(ingredientesList.slice(i, i + 6));
        }
        
        return chunkedIngredientes.map((chunk, pageIndex) => `
          <amp-story-page id="ingredientes-${pageIndex + 1}" auto-advance-after="7s">
            <amp-story-grid-layer template="fill">
              <div class="pagina-conteudo">
                <div class="conteudo-header">
                  <h2 class="conteudo-titulo">Ingredientes ${pageIndex + 1}/${chunkedIngredientes.length}</h2>
                </div>
                
                <div class="conteudo-box" animate-in="fade-in" animate-in-duration="0.6s">
                  <ul class="ingredientes-lista">
                    ${chunk.map((item: string, index: number) => 
                      `<li class="ingrediente-item" animate-in="fly-in-left" animate-in-delay="${0.2 + index * 0.1}s">${item}</li>`
                    ).join('')}
                  </ul>
                </div>
              </div>
            </amp-story-grid-layer>
          </amp-story-page>
        `).join('')
      })()}

      <!-- MODO DE PREPARO -->
      ${(() => {
        // Dividir passos em grupos de 4
        const chunkedSteps = [];
        for (let i = 0; i < stepsList.length; i += 4) {
          chunkedSteps.push(stepsList.slice(i, i + 4));
        }
        
        return chunkedSteps.map((chunk, pageIndex) => `
          <amp-story-page id="preparo-${pageIndex + 1}" auto-advance-after="7s">
            <amp-story-grid-layer template="fill">
              <div class="pagina-conteudo">
                <div class="conteudo-header">
                  <h2 class="conteudo-titulo">Modo de Preparo ${pageIndex + 1}/${chunkedSteps.length}</h2>
                </div>
                
                <div class="conteudo-box" animate-in="fade-in" animate-in-duration="0.6s">
                  <ol class="preparo-lista" style="counter-reset: preparo-counter ${pageIndex * 4}">
                    ${chunk.map((step: string, index: number) => 
                      `<li class="preparo-item" animate-in="fly-in-right" animate-in-delay="${0.2 + index * 0.1}s">${step}</li>`
                    ).join('')}
                  </ol>
                </div>
              </div>
            </amp-story-grid-layer>
          </amp-story-page>
        `).join('')
      })()}
      
      <!-- PÁGINA FINAL -->
      <amp-story-page id="final" auto-advance-after="7s">
        <amp-story-grid-layer template="fill">
          <div class="final-page">
            <div style="position: absolute; top: 0; left: 0; right: 0; padding: 16px; background: rgba(255, 100, 0, 0.9); text-align: center; border-bottom-left-radius: 24px; border-bottom-right-radius: 24px;">
              <h3 style="margin: 0; font-size: 1.4em; font-weight: 700;">GOSTOU DA RECEITA?</h3>
            </div>
            
            <div style="padding: 20px; text-align: center; margin-top: 40px;">
              <h2 class="final-title" animate-in="fade-in" animate-in-duration="0.6s" style="font-size: 1.8em; line-height: 1.2; margin-bottom: 20px;">
                Quer conferir valores nutricionais, dicas do chef e harmonização dessa receita?
              </h2>
              
              <!-- Imagem adicionada -->
              <div style="margin: 15px auto; width: 90%; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.2);" animate-in="fade-in" animate-in-duration="0.8s">
                <amp-img 
                  src="${receita.imageUrl}" 
                  width="720"
                  height="480"
                  layout="responsive"
                  alt="Mais receitas deliciosas">
                </amp-img>
              </div>
              
              <a href="/receita/${slug}" style="text-decoration: none;">
                <div class="cta-button" animate-in="fade-in" animate-in-delay="0.6s" style="background: white; color: #ff6a00; font-weight: 700; font-size: 1.4em; padding: 15px 25px; border-radius: 40px; box-shadow: 0 4px 16px rgba(0,0,0,0.2); margin: 0 auto; max-width: 80%; text-transform: uppercase;">
                  Clique aqui e confira!
                </div>
              </a>
            </div>
            
            
          </div>
        </amp-story-grid-layer>
      </amp-story-page>

    </amp-story>
  </body>
</html>`,
    {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
      },
    }
  );
}