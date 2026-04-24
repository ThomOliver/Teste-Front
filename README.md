#  Products Web App

Aplicação web desenvolvida em React/Next.js para listagem e visualização de produtos consumindo a API pública da DummyJSON.

---

# Tecnologias Utilizadas

## Principais

- React (Next.js App Router)
- TypeScript
- Tailwind CSS
- TanStack Query (React Query)
- Axios
- Zustand

---

# Arquitetura do Projeto

src/
├── app/           # Rotas (Next.js App Router)
├── components/    # Componentes reutilizáveis (cards, inputs, etc)
├── hooks/         # Hooks customizados (useProducts, useDebounce...)
├── providers/     # Providers globais (Auth, QueryClient)
├── services/      # Camada de API (requests)
├── storage/       # Manipulação de token/localStorage
├── styles/        # Estilização global (Tailwind)
├── types/         # Tipagens globais
└── utils/         # Helpers

---

# Funcionalidades

## Autenticação

- Login com persistência de sessão
- Armazenamento de token
- Interceptor automático com Axios
- Logout

---

## Produtos

- Listagem de produtos
- Busca com debounce
- Filtro por categoria
- Filtro por preço
- Paginação
- Cache com React Query
- Tela de detalhes do produto
- Estados de loading / erro / vazio

---

# Decisões Técnicas

## React Query

Responsável por:

- Cache automático
- Revalidação de dados
- Controle de loading e erro
- Sincronização de estado remoto

---

## Zustand

Utilizado para gerenciamento de estado global leve (ex: autenticação).

---

## Axios + Interceptors

Configurado para:

- Injetar token automaticamente
- Centralizar chamadas HTTP
- Preparar base para escalabilidade

---

## Debounce na busca

Implementado via hook customizado (`useDebounce`) para evitar múltiplas requisições desnecessárias.

---

# Regras de Negócio Implementadas

- Filtro por preço aplicado no frontend
- Paginação após filtro de produtos
- Busca integrada com API
- Cache invalidado automaticamente ao mudar filtros

---

# Telas

## Home

- Listagem de produtos
- Filtros (busca, categoria, preço)

## Detalhes do Produto

- Informações completas
- Imagens
- Preço

---

# Como executar

## Instalar dependências

npm install

---

## Rodar o projeto

npm run dev

---

## Acessar no navegador

http://localhost:3000

---

#  Login para testes

API DummyJSON:

username: emilys  
password: emilyspass  

---

# Autor

Thomas Oliveira# Teste-Front
