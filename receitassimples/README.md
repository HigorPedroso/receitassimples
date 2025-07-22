# Receitas Simples

Este projeto é uma aplicação web que utiliza AMP (Accelerated Mobile Pages) para apresentar receitas de forma interativa e visualmente atraente através de histórias.

## Estrutura do Projeto

- **app/pages/web-stories/[slug]/page.tsx**: Define uma página de web story que utiliza AMP para renderização. Inclui a estrutura da história, informações do título e do editor, além de várias páginas de história com imagens e texto.

- **src/recipes/index.ts**: Contém os dados das receitas ou funções para recuperar receitas. Pode exportar um array de objetos de receita ou funções que retornam detalhes da receita com base no slug.

- **types/amp.d.ts**: Declara os elementos AMP personalizados usados no projeto, garantindo que o TypeScript os reconheça e forneça verificação de tipos.

- **tsconfig.json**: Arquivo de configuração para TypeScript. Especifica as opções do compilador e os arquivos a serem incluídos na compilação.

- **package.json**: Arquivo de configuração para npm. Lista as dependências e scripts do projeto.

## Como Configurar

1. Clone o repositório:
   ```
   git clone <URL do repositório>
   ```

2. Navegue até o diretório do projeto:
   ```
   cd receitassimples
   ```

3. Instale as dependências:
   ```
   npm install
   ```

4. Inicie o servidor de desenvolvimento:
   ```
   npm run dev
   ```

## Como Usar

Acesse a aplicação em seu navegador através do endereço `http://localhost:3000`. Navegue pelas histórias de receitas e explore as instruções e ingredientes de cada uma.

## Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para abrir um pull request ou relatar problemas.