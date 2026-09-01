# Nome do Projeto

> Descreva aqui em 1-2 linhas o objetivo do projeto.

## Stack

- **Linguagem:** JavaScript
- **Framework:** Next.js
- **Gerenciador de pacotes:** npm
- **Lint/Formatação:** ESLint + Prettier

## Estrutura de pastas

```
├── src/
│   ├── app/              # Rotas (App Router do Next.js)
│   ├── components/       # Componentes reutilizáveis de UI
│   ├── services/         # Chamadas à API / integrações externas
│   ├── hooks/            # Custom hooks
│   ├── utils/            # Funções utilitárias
│   └── styles/           # Estilos globais
├── public/                # Arquivos estáticos (imagens, favicon, etc.)
├── .env.example            # Exemplo de variáveis de ambiente
├── .eslintrc.json           # Configuração do ESLint
├── .prettierrc               # Configuração do Prettier
└── package.json
```

## Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 18 ou superior recomendada)
- npm (instalado junto com o Node.js)

## Instalação

Clone o repositório e instale as dependências:

```bash
git clone <url-do-repositorio>
cd <nome-do-projeto>
npm install
```

## Variáveis de ambiente

Copie o arquivo de exemplo e preencha com os valores corretos:

```bash
cp .env.example .env
```

| Variável         | Descrição                          |
|------------------|-------------------------------------|
| `NEXT_PUBLIC_API_URL` | URL base da API backend         |

## Rodando o projeto

Ambiente de desenvolvimento:

```bash
npm run dev
```

O projeto estará disponível em `http://localhost:3000`.

Build de produção:

```bash
npm run build
npm run start
```

## Lint e formatação

Verificar problemas de lint:

```bash
npm run lint
```

Formatar o código automaticamente:

```bash
npm run format
```

## Scripts disponíveis

| Comando          | Descrição                              |
|------------------|------------------------------------------|
| `npm run dev`    | Inicia o servidor em modo desenvolvimento |
| `npm run build`  | Gera o build de produção                |
| `npm run start`  | Inicia o servidor com o build gerado     |
| `npm run lint`   | Executa o linter                        |
| `npm run format` | Formata o código com o Prettier          |

## Padrões e convenções

- Componentes em `PascalCase` (ex: `UserCard.jsx`)
- Hooks customizados prefixados com `use` (ex: `useAuth.js`)
- Commits seguindo o padrão [Conventional Commits](https://www.conventionalcommits.org/) (ex: `feat: adiciona tela de login`)

## Contribuindo

1. Crie uma branch a partir da `main`: `git checkout -b feature/nome-da-feature`
2. Faça commit das alterações
3. Abra um Pull Request descrevendo a mudança
