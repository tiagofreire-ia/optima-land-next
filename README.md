# ⚡ Óptima IA - Landing Page

![Preview da Landing Page](./public/screenshot.png)

<div align="center">

  <img src="https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Zod-3068B7?style=for-the-badge&logo=zod&logoColor=white" alt="Zod" />

  <br />
  <br />

  <a href="https://www.optimati.com.br">
    <img src="https://img.shields.io/badge/Ver_Site_Online-FF5722?style=for-the-badge&logo=vercel&logoColor=white" alt="Website" />
  </a>
</div>

---

## Sobre o Projeto

Uma landing page moderna e de alta performance desenvolvida para a **Óptima IA**. O foco deste projeto foi criar uma arquitetura escalável utilizando a stack mais recente do **Next.js 14 (App Router)**, com otimização agressiva de SEO, acessibilidade e monitoramento de conversão.

## Tecnologias e Funcionalidades

*   **Core:** Next.js 14, React, TypeScript
*   **UI/UX:** Tailwind CSS, Lucide Icons, Shadcn UI-inspired components
*   **Dados:** React Hook Form + Zod (Validação Robusta)
*   **Automação:** Webhook para N8N (Integração de Leads) e Mailchimp
*   **Analytics:** Google Analytics 4 (Carregamento Otimizado via `next/script`)
*   **Performance:** Code splitting, Lazy loading, Otimização de imagens

## Estrutura do Projeto

A arquitetura segue os princípios de clean code e modularidade:

```bash
/
├── app/                    # App Router (páginas e layouts)
│   ├── cookies/            # Política de cookies
│   ├── privacy/            # Política de privacidade
│   ├── terms/              # Termos de serviço
│   └── layout.tsx          # Layout raiz com SEO (Metadata) e Analytics
├── components/             # Componentes React
│   ├── sections/           # Seções da LP (Hero, Services, Testimonials, etc.)
│   ├── GoogleAnalytics.tsx # Componente de tracking otimizado
│   └── index.ts            # Barrel file para exports
├── constants/              # Dados estáticos (Serviços, Agentes, Testemunhos)
│   └── index.ts
├── lib/                    # Lógica de negócios
│   ├── config.ts           # Configurações globais (URL, Contato, SEO)
│   └── helpers.ts          # Utilitários (Formatadores, Trackers)
├── hooks/                  # Custom React Hooks
├── types/                  # Definições TypeScript
└── public/                 # Assets estáticos (logo, favicon)
```

## Instalação e Configuração

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Variáveis de Ambiente
Renomeie `.env.example` para `.env.local` e preencha:

```env
NEXT_PUBLIC_N8N_WEBHOOK_URL=https://webhook.n8n.seu-workflow  # Integração do form
NEXT_PUBLIC_GA_ID=G-XXXXXXXX                              # Seu ID do Google Analytics
```

### Rodando Localmente

1.  **Instale as dependências:**
    ```bash
    npm install
    ```

2.  **Inicie o servidor de desenvolvimento:**
    ```bash
    npm run dev
    ```
    Acesse `http://localhost:3000`

## Build e Deploy

Para gerar a versão otimizada para produção:

```bash
npm run build
npm start
```

### Deploy na Vercel
O projeto é otimizado para a Vercel. Basta conectar o repositório e as variáveis de ambiente serão detectadas automaticamente (se configuradas no painel).

## Qualidade de Código

*   **Linting:** `npm run lint` (ESLint Next.js config)
*   **Formatação:** Prettier
*   **SEO:** Sitemap automático (`/sitemap.xml`) e Robots (`/robots.txt`)

---

**Desenvolvido pela [Óptima IA](https://www.optimati.com.br)**
