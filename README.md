# SyntaxWear

[![Demo](https://img.shields.io/badge/demo-Vercel-000000?logo=vercel&logoColor=white)](https://syntax-wear-app-nine-tau.vercel.app)

Aplicação web de vitrine para uma marca de calçados. O projeto simula uma loja completa no front-end, com página inicial, catálogo por categorias, detalhe de produto, carrinho de compras e telas de autenticação.

**Demo:** https://syntax-wear-app-nine-tau.vercel.app

Os dados de produtos e categorias são estáticos (mocks) e ficam no próprio projeto. O carrinho é persistido no `localStorage` do navegador.

## Tecnologias

- React 19
- TypeScript
- Vite
- TanStack Router (rotas baseadas em arquivos)
- Tailwind CSS v4
- React Hook Form + Zod
- React Icons

## Requisitos

- Node.js 20 ou superior
- npm

## Como executar

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

O Vite exibe no terminal o endereço local (normalmente `http://localhost:5173`).

Para gerar e pré-visualizar a versão de produção:

```bash
npm run build
npm run preview
```

Para verificar o código com o ESLint:

```bash
npm run lint
```

## Funcionalidades

- Página inicial com banner, categorias em destaque e galeria de imagens
- Catálogo geral de produtos em `/products`
- Página de detalhe do produto com preço, parcelamento, descrição e cálculo de frete por CEP
- Filtro de produtos por categoria de estilo ou por público (Masculino, Feminino, Outlet)
- Carrinho com adição, remoção e alteração de quantidade, persistido no navegador
- Menu responsivo com versão mobile em drawer
- Telas de login e cadastro com validação de formulário (incluindo CPF)

## Rotas

| Rota | Descrição |
|------|-----------|
| `/` | Página inicial |
| `/products` | Lista completa de produtos |
| `/products/:productId` | Detalhe do produto |
| `/products/category/:category` | Produtos filtrados por categoria |
| `/about` | Página institucional |
| `/our-stores` | Página das lojas |
| `/sign-in` | Login |
| `/sign-up` | Cadastro |

As rotas são geradas automaticamente a partir de `src/pages` pelo plugin do TanStack Router. O arquivo `src/router-tree-gen.ts` é gerado no desenvolvimento/build e não deve ser editado manualmente.

## Estrutura do projeto

```
src/
├── assets/         imagens e fontes
├── components/     componentes reutilizáveis (Header, Footer, ProductCard, CartDrawer, etc.)
├── contexts/       contexto e provider do carrinho
├── interfaces/     tipos TypeScript (Product, Category, Address)
├── mocks/          dados de produtos e categorias
├── pages/          rotas da aplicação
├── styles/         estilos globais e tema do Tailwind
└── utils/          funções auxiliares (formatação de moeda, validação de CPF)
```

O arquivo `src/App.tsx` cria o roteador e monta o `RouterProvider`. O layout principal fica em `src/pages/_app/layout.tsx`, onde estão o Header, o Footer e o `CartProvider`. As telas de autenticação (`_auth`) ficam fora desse layout.

## Produtos e categorias

Cada produto possui duas classificações independentes:

- `category`: o estilo do produto (Casual, Esporte, Moderno ou Futurista)
- `department`: o público ou linha (Masculino, Feminino ou Outlet)

Os cards da página inicial usam as categorias de estilo. O menu de navegação e o rodapé usam os públicos. A rota `/products/category/:category` verifica as duas classificações, portanto funciona tanto para estilos quanto para públicos.

Os dados ficam em `src/mocks/categories.ts` e `src/mocks/products.ts`. Para incluir um produto, adicione um objeto à lista com `category` e `department` preenchidos.

## Formulários e cálculo de frete

Os formulários usam React Hook Form com validação via Zod. O formulário de CEP consulta a API pública do ViaCEP (`https://viacep.com.br`) e calcula o custo de entrega conforme a região do endereço.

## Observações

- O projeto não possui back-end; produtos, categorias e autenticação são simulados.
- As fontes Ubuntu estão em `src/assets/fonts` e o favicon em `public/favicon.svg`.
- As imagens utilizadas na interface ficam em `src/assets/images`.
