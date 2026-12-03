import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

/* Idioma do site: português, inglês, espanhol e "cubano".
   A escolha fica salva no localStorage e atualiza o <html lang>. */

export const LANGUAGES = [
  { code: 'en', label: 'English', flag: 'us', htmlLang: 'en' },
  { code: 'pt', label: 'Português', flag: 'br', htmlLang: 'pt-BR' },
  { code: 'es', label: 'Español', flag: 'es', htmlLang: 'es' },
  { code: 'cu', label: 'Cubano', flag: 'cu', htmlLang: 'es-CU' },
]

const STORAGE_KEY = 'wallas-language'
const DEFAULT_LANG = 'pt'

const DICT = {
  pt: {
    meta: 'Wallas — Desenvolvedor Criativo',
    nav: {
      projects: 'Projetos',
      code: 'Código',
      contact: 'Contato',
      cta: 'Fale comigo',
      main: 'Navegação principal',
      allRepos: 'Ver todos os repositórios',
      open: 'Abrir',
      theme: 'Alternar tema',
      language: 'Mudar idioma',
      langMenu: 'Idioma do site',
    },
    projects: {
      title: 'Trabalhos.',
      profile: 'Perfil',
      repos: 'Repos públicos',
      codeMapped: 'De código mapeado',
      mainLanguage: 'Linguagem principal',
      all: 'Ver todos os repositórios no GitHub',
      open: 'Abrir {name} no GitHub',
      chart:
        'Distribuição de bytes por linguagem: CSS 53%, JavaScript 19%, TypeScript 14%, HTML 10%, C# 4%',
      repo: {
        'portofolio-wallas': 'Meu portfólio — este site.',
        'project-accel': 'Project Accel for proplayers.',
        mecagent: 'Sem descrição — confira os detalhes no GitHub.',
        jdev: 'Html, css etcs — estudos e experimentos front-end.',
        'pitstop-bot': 'Sem descrição — confira os detalhes no GitHub.',
      },
    },
    stack: {
      title: 'Código.',
      lead: 'As linguagens que eu uso no dia a dia — do baixo nível ao visual.',
      desc: {
        cpp: 'Sistemas e performance — algoritmos, estudos e desafios de baixo nível.',
        lua: 'Scripts e automação — leve e rápida, ótima para ferramentas e jogos.',
        ts: 'A web tipada de ponta a ponta. É o que roda o Project-Accel.',
        js: 'A lógica interativa da web — interfaces, ferramentas e animações.',
        html: 'A estrutura viva de tudo que aparece na tela.',
        css: 'Design de interfaces — este site é desenhado com ele.',
      },
    },
    contact: {
      title: 'Contato.',
      lead: 'Aberto a freelas, parcerias e conversas boas sobre design e código. Respondo o mais rápido possível.',
      name: 'Nome',
      namePh: 'Seu nome',
      email: 'Email',
      emailPh: 'voce@exemplo.com',
      message: 'Mensagem',
      messagePh: 'Oi Wallas, vamos conversar sobre…',
      terms: 'Aceito os termos e condições',
      termsJoke: '(os termos: seja gente boa)',
      submit: 'Enviar mensagem',
      socials: 'Redes sociais',
    },
    feedback: {
      title: 'Feedback.',
      lead: 'Sua opinião ajuda a melhorar o próximo deploy. Leva menos de 10 segundos.',
      question: 'Esse site te ajudou?',
      levels: {
        awful: 'Péssimo',
        bad: 'Ruim',
        ok: 'Ok',
        good: 'Bom',
        love: 'Amei',
      },
      whyLow: 'O que deu errado?',
      whyHigh: 'O que ajudou mais?',
      reasons: {
        hard: 'Difícil de seguir',
        example: 'Faltou um exemplo',
        old: 'Desatualizado',
        broken: 'O código não funcionou',
        clear: 'Passos claros',
        examples: 'Bons exemplos',
        fast: 'Achei rapidinho',
      },
      note: 'Algo mais? (opcional)',
      send: 'Enviar feedback',
      thanks: 'Obrigado, isso ajuda!',
      thanksSub: 'A gente lê cada anotação.',
      change: 'Mudar minha resposta',
    },
    footer: {
      rights: '© {year} Wallas Sampaio',
      socials: 'Redes sociais',
    },
  },
  en: {
    meta: 'Wallas — Creative Developer',
    nav: {
      projects: 'Projects',
      code: 'Code',
      contact: 'Contact',
      cta: 'Get in touch',
      main: 'Main navigation',
      allRepos: 'View all repositories',
      open: 'Open',
      theme: 'Toggle theme',
      language: 'Change language',
      langMenu: 'Site language',
    },
    projects: {
      title: 'Work.',
      profile: 'Profile',
      repos: 'Public repos',
      codeMapped: 'Code mapped',
      mainLanguage: 'Main language',
      all: 'View all repositories on GitHub',
      open: 'Open {name} on GitHub',
      chart:
        'Byte distribution by language: CSS 53%, JavaScript 19%, TypeScript 14%, HTML 10%, C# 4%',
      repo: {
        'portofolio-wallas': 'My portfolio — this very site.',
        'project-accel': 'Project Accel for pro players.',
        mecagent: 'No description — see the details on GitHub.',
        jdev: 'HTML, CSS etc. — front-end studies and experiments.',
        'pitstop-bot': 'No description — see the details on GitHub.',
      },
    },
    stack: {
      title: 'Code.',
      lead: 'The languages I use every day — from low level to visual.',
      desc: {
        cpp: 'Systems and performance — algorithms, studies and low-level challenges.',
        lua: 'Scripts and automation — light and fast, great for tools and games.',
        ts: 'Typed web from end to end. It powers Project-Accel.',
        js: 'The interactive logic of the web — interfaces, tools and animations.',
        html: 'The living structure of everything on screen.',
        css: 'Interface design — this site is drawn with it.',
      },
    },
    contact: {
      title: 'Contact.',
      lead: 'Open to freelance work, partnerships and good conversations about design and code. I reply as soon as I can.',
      name: 'Name',
      namePh: 'Your name',
      email: 'Email',
      emailPh: 'you@example.com',
      message: 'Message',
      messagePh: "Hi Wallas, let's talk about…",
      terms: 'I accept the terms and conditions',
      termsJoke: '(the terms: be a decent human)',
      submit: 'Send message',
      socials: 'Social networks',
    },
    feedback: {
      title: 'Feedback.',
      lead: 'Your opinion helps improve the next deploy. It takes less than 10 seconds.',
      question: 'Did this site help you?',
      levels: {
        awful: 'Terrible',
        bad: 'Bad',
        ok: 'Okay',
        good: 'Good',
        love: 'Loved it',
      },
      whyLow: 'What went wrong?',
      whyHigh: 'What helped the most?',
      reasons: {
        hard: 'Hard to follow',
        example: 'Missing an example',
        old: 'Out of date',
        broken: 'The code did not work',
        clear: 'Clear steps',
        examples: 'Good examples',
        fast: 'Found it quickly',
      },
      note: 'Anything else? (optional)',
      send: 'Send feedback',
      thanks: 'Thank you, that helps!',
      thanksSub: 'We read every note.',
      change: 'Change my answer',
    },
    footer: {
      rights: '© {year} Wallas Sampaio',
      socials: 'Social networks',
    },
  },
  es: {
    meta: 'Wallas — Desarrollador Creativo',
    nav: {
      projects: 'Proyectos',
      code: 'Código',
      contact: 'Contacto',
      cta: 'Hablemos',
      main: 'Navegación principal',
      allRepos: 'Ver todos los repositorios',
      open: 'Abrir',
      theme: 'Cambiar tema',
      language: 'Cambiar idioma',
      langMenu: 'Idioma del sitio',
    },
    projects: {
      title: 'Trabajos.',
      profile: 'Perfil',
      repos: 'Repos públicos',
      codeMapped: 'De código mapeado',
      mainLanguage: 'Lenguaje principal',
      all: 'Ver todos los repositorios en GitHub',
      open: 'Abrir {name} en GitHub',
      chart:
        'Distribución de bytes por lenguaje: CSS 53%, JavaScript 19%, TypeScript 14%, HTML 10%, C# 4%',
      repo: {
        'portofolio-wallas': 'Mi portafolio — este sitio.',
        'project-accel': 'Project Accel para proplayers.',
        mecagent: 'Sin descripción — mira los detalles en GitHub.',
        jdev: 'HTML, CSS, etc. — estudios y experimentos front-end.',
        'pitstop-bot': 'Sin descripción — mira los detalles en GitHub.',
      },
    },
    stack: {
      title: 'Código.',
      lead: 'Los lenguajes que uso a diario — del bajo nivel a lo visual.',
      desc: {
        cpp: 'Sistemas y rendimiento — algoritmos, estudios y retos de bajo nivel.',
        lua: 'Scripts y automatización — ligera y rápida, ideal para herramientas y juegos.',
        ts: 'La web tipada de punta a punta. Es lo que corre Project-Accel.',
        js: 'La lógica interactiva de la web — interfaces, herramientas y animaciones.',
        html: 'La estructura viva de todo lo que ves en pantalla.',
        css: 'Diseño de interfaces — este sitio está dibujado con él.',
      },
    },
    contact: {
      title: 'Contacto.',
      lead: 'Abierto a freelances, colaboraciones y buenas conversaciones sobre diseño y código. Respondo lo antes posible.',
      name: 'Nombre',
      namePh: 'Tu nombre',
      email: 'Email',
      emailPh: 'tu@ejemplo.com',
      message: 'Mensaje',
      messagePh: 'Hola Wallas, hablemos de…',
      terms: 'Acepto los términos y condiciones',
      termsJoke: '(los términos: sé buena gente)',
      submit: 'Enviar mensaje',
      socials: 'Redes sociales',
    },
    feedback: {
      title: 'Feedback.',
      lead: 'Tu opinión ayuda a mejorar el próximo deploy. Toma menos de 10 segundos.',
      question: '¿Te sirvió este sitio?',
      levels: {
        awful: 'Pésimo',
        bad: 'Malo',
        ok: 'Ok',
        good: 'Bueno',
        love: 'Me encantó',
      },
      whyLow: '¿Qué salió mal?',
      whyHigh: '¿Qué ayudó más?',
      reasons: {
        hard: 'Difícil de seguir',
        example: 'Faltó un ejemplo',
        old: 'Desactualizado',
        broken: 'El código no funcionó',
        clear: 'Pasos claros',
        examples: 'Buenos ejemplos',
        fast: 'Lo encontré rapidito',
      },
      note: '¿Algo más? (opcional)',
      send: 'Enviar feedback',
      thanks: '¡Gracias, eso ayuda!',
      thanksSub: 'Leemos cada nota.',
      change: 'Cambiar mi respuesta',
    },
    footer: {
      rights: '© {year} Wallas Sampaio',
      socials: 'Redes sociales',
    },
  },
  cu: {
    meta: 'Wallas — Desarrollador Creativo',
    nav: {
      projects: 'Proyectos',
      code: 'Código',
      contact: 'Contacto',
      cta: 'Dale, escríbeme',
      main: 'Navegación principal',
      allRepos: 'Ver todos los repos, asere',
      open: 'Abrir',
      theme: 'Cambiar tema',
      language: 'Cambiar idioma',
      langMenu: 'Idioma del sitio',
    },
    projects: {
      title: 'Trabajos.',
      profile: 'Perfil',
      repos: 'Repos públicos',
      codeMapped: 'De código mapeao',
      mainLanguage: 'Lenguaje principal',
      all: 'Ver todos los repos en GitHub',
      open: 'Abrir {name} en GitHub, compa',
      chart:
        'Distribución de bytes por lenguaje: CSS 53%, JavaScript 19%, TypeScript 14%, HTML 10%, C# 4%',
      repo: {
        'portofolio-wallas': 'Mi portafolio — este sitio, asere.',
        'project-accel': 'Project Accel pa’ los proplayers.',
        mecagent: 'Sin descripción — míralo en GitHub, compa.',
        jdev: 'HTML, CSS y etc. — inventos de front-end.',
        'pitstop-bot': 'Sin descripción — míralo en GitHub, compa.',
      },
    },
    stack: {
      title: 'Código.',
      lead: 'Los lenguajes que uso to’ los días — del bajo nivel a lo visual, qué bola.',
      desc: {
        cpp: 'Sistemas y velocidad — algoritmos, estudios y retos de bajo nivel.',
        lua: 'Scripts y automatización — ligera y rápida, buena para inventos y juegos.',
        ts: 'La web tipada de punta a punta. Es lo que mueve Project-Accel.',
        js: 'La lógica interactiva de la web — pantallas, herramientas y animaciones.',
        html: 'La estructura viva de todo lo que se ve en pantalla.',
        css: 'Diseño de pantallas — este sitio está hecho con él.',
      },
    },
    contact: {
      title: 'Contacto.',
      lead: 'Abierto a freelas, inventos y conversaciones buenas de diseño y código. Respondo rapidito.',
      name: 'Nombre',
      namePh: 'Tu nombre, compa',
      email: 'Email',
      emailPh: 'tu@ejemplo.com',
      message: 'Mensaje',
      messagePh: '¿Qué bola, Wallas? Hablemos de…',
      terms: 'Acepto los términos y condiciones',
      termsJoke: '(los términos: pórtate bien, compa)',
      submit: 'Mandar mensaje',
      socials: 'Redes sociales',
    },
    feedback: {
      title: 'Feedback.',
      lead: 'Tu opinión ayuda a mejorar el próximo deploy. Toma menos de 10 segundos.',
      question: '¿Te sirvió este sitio o qué?',
      levels: {
        awful: 'Malo malo',
        bad: 'Flojo',
        ok: 'Normal',
        good: 'Bueno',
        love: 'La rompiste',
      },
      whyLow: '¿Qué salió mal?',
      whyHigh: '¿Qué fue lo mejor?',
      reasons: {
        hard: 'Difícil de seguir',
        example: 'Faltó un ejemplo',
        old: 'Viejo',
        broken: 'El código no sirvió',
        clear: 'Pasos claros',
        examples: 'Buenos ejemplos',
        fast: 'Rapidito',
      },
      note: '¿Algo más? (opcional)',
      send: 'Mandar feedback',
      thanks: '¡Gracias, eso ayuda!',
      thanksSub: 'Leemos to’as las notas.',
      change: 'Cambiar mi respuesta',
    },
    footer: {
      rights: '© {year} Wallas Sampaio',
      socials: 'Redes sociales',
    },
  },
}

const LanguageContext = createContext(null)

const readSaved = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && DICT[saved]) return saved
  } catch {
    // localStorage indisponível
  }
  return DEFAULT_LANG
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readSaved)

  useEffect(() => {
    const meta = LANGUAGES.find((item) => item.code === lang)
    if (!meta) return
    document.documentElement.lang = meta.htmlLang
    document.title = DICT[lang].meta
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // ignora
    }
  }, [lang])

  const setLang = useCallback((code) => {
    if (DICT[code]) setLangState(code)
  }, [])

  const t = useCallback(
    (key, vars) => {
      const path = key.split('.')
      const resolve = (dict) => {
        let value = dict
        for (const part of path) {
          value = value?.[part]
          if (value === undefined) return undefined
        }
        return value
      }
      let value = resolve(DICT[lang])
      if (typeof value !== 'string') value = resolve(DICT[DEFAULT_LANG])
      if (typeof value !== 'string') return key
      return value.replace(/\{(\w+)\}/g, (_, name) =>
        vars?.[name] !== undefined ? String(vars[name]) : `{${name}}`,
      )
    },
    [lang],
  )

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage precisa estar dentro de LanguageProvider')
  return ctx
}
