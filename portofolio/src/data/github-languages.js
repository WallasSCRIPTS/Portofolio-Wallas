// Panorama real via API do GitHub (nov/2026, snapshot).
// Bytes por linguagem somando os repositórios exibidos na página.
// MecAgent e PitStop---BOT ainda não publicaram código.

export const REPOS_PUBLICOS = 6

export const LANGUAGES = [
  { name: 'CSS', bytes: 221091, color: '#663399' },
  { name: 'JavaScript', bytes: 80971, color: '#f1e05a' },
  { name: 'TypeScript', bytes: 58139, color: '#3178c6' },
  { name: 'HTML', bytes: 40612, color: '#e34c26' },
  { name: 'C#', bytes: 18858, color: '#178600' },
]

export const TOTAL_BYTES = LANGUAGES.reduce((sum, lang) => sum + lang.bytes, 0)

export const LANGUAGE_SHARES = LANGUAGES.map((lang) => ({
  ...lang,
  percent: (lang.bytes / TOTAL_BYTES) * 100,
  kilobytes: lang.bytes / 1024,
}))

export const TOTAL_KILOBYTES = TOTAL_BYTES / 1024
