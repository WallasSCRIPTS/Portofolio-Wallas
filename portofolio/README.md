# Portfólio — aplicação

Aplicação **React 19 + Vite 8** do portfólio de Wallas Sampaio. A prévia visual,
os destaques e a visão geral do projeto estão no [README da raiz](../README.md).

## Rodando localmente

Requisitos: **Node.js 20.19+** ou **22.12+**.

```bash
npm install
npm run dev
```

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento em `http://localhost:5173` |
| `npm run build` | Build de produção em `dist/` |
| `npm run preview` | Serve o build localmente |
| `npm run lint` | Roda o Oxlint |

## Organização

- `src/components/` — seções e componentes de interface (Hero, Nav, Projects,
  Stack, Contact, Feedback, Footer).
- `src/components/ASCIIText.jsx` e `src/components/GradientASCII.jsx` —
  componentes WebGL do hero, adaptados do [React Bits](https://reactbits.dev/).
- `src/i18n/` — dicionários e provider de idioma (PT, EN, ES e CU).
- `src/data/` — repositórios, contatos e panorama de linguagens do GitHub.
- `src/index.css` — design system, temas claro/escuro e layout.
- `src/hooks/` — tema e revelações no scroll.

O build é totalmente estático e não depende de backend. Tema, idioma e respostas
do feedback ficam no `localStorage` do navegador.
