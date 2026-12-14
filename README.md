🎨 Doações - Frontend

> Breve descrição sobre a interface da aplicação, funcionalidades principais para o usuário final e qual API/Backend ela consome.

---

## 🛠️ Tecnologias Utilizadas

* **Framework / Biblioteca:** React / Next.js / Vue.js / Angular
* **Linguagem:** TypeScript / JavaScript
* **Estilização:** Tailwind CSS / Styled Components / CSS Modules / Shadcn UI
* **Gerenciamento de Estado:** Zustand / Redux Toolkit / Context API / Pinia
* **Requisições HTTP & Cache:** Axios / TanStack Query (React Query) / Fetch API
* **Formulários e Validação:** React Hook Form + Zod / Yup
* **Testes:** Vitest / Jest / Cypress / Playwright
* **Build Tool:** Vite / Webpack / Turbopack

<<<<<<< HEAD
---

## 📋 Pré-requisitos
=======
EStrutura de pastas
>>>>>>> f3f6439 (inicio)

Antes de começar, certifique-se de ter instalado em sua máquina:
* [Git](https://git-scm.com/)
* [Node.js](https://nodejs.org/) (v20+)
* Gerenciador de pacotes (`npm`, `yarn` ou `pnpm`)
* API Backend em execução (localmente ou via URL de homologação)

---

## 🚀 Como Executar Localmente

### 1. Clonar o repositório
```bash
git clone [https://github.com/seu-usuario/nome-do-repositorio-frontend.git](https://github.com/seu-usuario/nome-do-repositorio-frontend.git)
cd nome-do-repositorio-frontend
2. Instalar as dependências
Bash
npm install
3. Configurar as variáveis de ambiente
Copie o arquivo de exemplo e preencha com as configurações do ambiente:

Bash
cp .env.example .env
Exemplo de conteúdo do .env:

Snippet de código
VITE_API_URL="http://localhost:3000/api"
VITE_APP_NAME="Nome da Aplicação"
(Nota: Para Next.js, utilize o prefixo NEXT_PUBLIC_ nas variáveis expostas ao navegador).

4. Iniciar o servidor de desenvolvimento
Bash
npm run dev
A aplicação estará acessível em: http://localhost:5173 (ou http://localhost:3000)

📦 Build e Preview de Produção
Para gerar os arquivos estáticos otimizados para deploy:

Bash
# Gerar build de produção
npm run build

# Visualizar o build localmente
npm run preview
🧪 Executar Testes e Linter
Bash
# Testes unitários e de componentes
npm run test

# Testes End-to-End (E2E)
npm run test:e2e

# Verificação de lint e formatação
npm run lint
✨ Principais Funcionalidades
[x] Autenticação de usuários (Login, Cadastro e Recuperação de Senha)

[x] Dashboard com métricas e gráficos interativos

[x] Gerenciamento completo (CRUD) de registros com filtros e paginação

[x] Tema claro e escuro (Dark Mode)

[x] Layout responsivo (Mobile First)

📂 Estrutura de Pastas
Plaintext
src/
├── assets/          # Imagens, ícones, fontes e arquivos estáticos
├── components/      # Componentes reutilizáveis de UI (botões, modais, inputs)
├── contexts/        # Provedores de contexto global (Auth, Theme)
├── hooks/           # Custom hooks reutilizáveis
├── layouts/         # Estruturas de layout base (Navbar, Sidebar, Footer)
├── pages/           # Páginas / Rotas da aplicação
├── services/        # Configuração do cliente HTTP (Axios) e chamadas à API
├── styles/          # Estilos globais e configurações de tema
├── types/           # Interfaces e tipagens TypeScript
├── utils/           # Funções utilitárias (formatação de datas, moedas, máscaras)
├── App.tsx          # Componente raiz e configuração de rotas
└── main.tsx         # Ponto de entrada da aplicação
public/              # Arquivos públicos estáticos (favicon, manifest)
.env.example
package.json
README.md
