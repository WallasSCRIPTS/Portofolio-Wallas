<div align="center">

# Wallas Sampaio

**Portfólio pessoal · código, interfaces e direção de arte**

Um site construído com React, Vite e WebGL: hero em ASCII interativo,
dois temas, quatro idiomas e projetos reais.

[![React](https://img.shields.io/badge/React-19-0b0b0f?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-0b0b0f?style=flat-square&logo=vite&logoColor=FFD62E)](https://vite.dev/)
[![Motion](https://img.shields.io/badge/Motion-14-0b0b0f?style=flat-square)](https://motion.dev/)
[![WebGL 2](https://img.shields.io/badge/WebGL_2-GLSL-0b0b0f?style=flat-square&logo=webgl&logoColor=990000)](https://developer.mozilla.org/docs/Web/API/WebGL_API)
[![Idiomas](https://img.shields.io/badge/idiomas-PT_·_EN_·_ES_·_CU-0b0b0f?style=flat-square)](portofolio/src/i18n/LanguageContext.jsx)

</div>

---

## Prévia

Capturas do build de produção em `1440 px`, nos dois temas.

| Tema escuro | Tema claro |
| :---: | :---: |
| ![Hero do portfólio no tema escuro](docs/preview-hero-dark.jpg) | ![Hero do portfólio no tema claro](docs/preview-hero-light.jpg) |

| Trabalhos — tema escuro | Trabalhos — tema claro |
| :---: | :---: |
| ![Lista de projetos e panorama do GitHub no tema escuro](docs/preview-projects-dark.jpg) | ![Lista de projetos e panorama do GitHub no tema claro](docs/preview-projects-light.jpg) |

| Código — tema claro | Contato — tema claro |
| :---: | :---: |
| ![Seção de linguagens e ferramentas](docs/preview-code-light.jpg) | ![Formulário de contato e redes](docs/preview-contact-light.jpg) |

## O que tem no site

- **Hero em ASCII** — o nome é desenhado com `ASCIIText` e o fundo é um
  gradiente gerado em WebGL 2 com `GradientASCII`. Ondas, chroma, tilt e
  ripple de clique respondem ao mouse.
- **Paleta adaptada ao tema** — no escuro o fundo usa azuis profundos; no
  claro ele muda para tons lavados que conversam com o resto da página.
- **Dois temas** — escuro por padrão, claro a um clique. A escolha fica em
  `localStorage`, com script anti-flash antes do primeiro paint e transição
  nativa via View Transitions quando disponível.
- **Quatro idiomas** — Português, English, Español e Cubano, com bandeiras,
  troca instantânea, persistência e atualização de `<html lang>` e do título.
- **Projetos reais** — cinco repositórios públicos de
  [WallasSCRIPTS](https://github.com/WallasSCRIPTS), com linguagem e data de
  atualização.
- **Panorama do GitHub** — barra empilhada com a proporção real das linguagens
  dos repositórios exibidos.
- **Contato e feedback** — formulário com validação e checkbox de termos que
  abre o e-mail; o cartão de feedback salva a resposta localmente, sem backend.
- **Detalhes de movimento** — cursor customizado em ponteiros finos, revelações
  no scroll e respeito a `prefers-reduced-motion` em todas as animações.

## Stack

| Camada | Tecnologias |
| --- | --- |
| Interface | React 19, Vite 8, Motion |
| Estilo | CSS puro com design tokens, Bricolage Grotesque, IBM Plex Mono e Inter |
| Gráficos | WebGL 2 + GLSL (hero ASCII e fundo em gradiente) |
| Estado | Context API + `localStorage` (tema, idioma e feedback) |

Sem backend e sem CMS: o site é totalmente estático e pode ser publicado em
qualquer host (GitHub Pages, Netlify, Vercel etc.).

## Como rodar

Requisitos: **Node.js 20.19+** ou **22.12+**.

```bash
git clone https://github.com/WallasSCRIPTS/Portofolio-Wallas.git
cd Portofolio-Wallas/portofolio
npm install
npm run dev
```

O servidor de desenvolvimento abre em `http://localhost:5173`.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera o build de produção em `dist/` |
| `npm run preview` | Serve o build de produção localmente |
| `npm run lint` | Roda o Oxlint |

## Estrutura

```text
Portofolio-Wallas/
├─ docs/                    # capturas usadas neste README
└─ portofolio/
   ├─ public/               # favicon
   ├─ src/
   │  ├─ assets/            # ícones e imagens
   │  ├─ components/        # Hero, Nav, Projects, Stack, Contact...
   │  ├─ data/              # repositórios, contatos e panorama do GitHub
   │  ├─ hooks/             # tema, revelações no scroll...
   │  ├─ i18n/              # dicionários PT/EN/ES/CU
   │  ├─ index.css          # design system, temas e layout
   │  ├─ App.jsx
   │  └─ main.jsx
   ├─ index.html
   └─ package.json
```

## Créditos

Os componentes `ASCIIText` e `GradientASCII` são adaptações dos componentes
oficiais do [React Bits](https://reactbits.dev/), ajustados para o layout,
as cores e os temas deste projeto.

## Contato

- **E-mail:** [wallassampaiog@gmail.com](mailto:wallassampaiog@gmail.com)
- **GitHub:** [@WallasSCRIPTS](https://github.com/WallasSCRIPTS)
- **LinkedIn:** [in/wallasscripts](https://linkedin.com/in/wallasscripts)
- **Instagram:** [@wallasscripts](https://instagram.com/wallasscripts)

<div align="center">

Feito por **Wallas Sampaio** — Cruz das Almas, BA.

</div>
