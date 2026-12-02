import { content } from '../maximum-attack/content.js'

const pages = {
  accueil: '/', chapitres: '/projets/#chapitres', 'a-propos': '/apropos/',
  competences: '/competences/', creations: '/creations/', tarifs: '/services/', contact: '/contact/',
}

export const chapters = content.projects
const rubrics = Object.fromEntries(Object.entries(pages).map(([name, path]) => [path.replace(/\/$/, ''), name]))

export function portfolioHref(value) {
  if (value.startsWith('#chapitre/')) return value.replace('#chapitre/', '/projets/') + '/'
  if (value.startsWith('https://nathaniel-dev.fr/')) return new URL(value).pathname
  return pages[value.slice(1)] || value
}

export function portfolioScreen({ pathname, hash }) {
  const path = pathname.replace(/\/$/, '')
  if (path === '') {
    if (hash.startsWith('#chapitre/')) return hash.slice(1)
    if (hash === '#chapitres') return 'chapitres'
    return 'accueil'
  }
  if (path === '/projets') return 'chapitres'
  const [, prefix, id, tab] = path.split('/')
  const item = prefix === 'projets' && chapters.find(project => project.id === id)
  if (item && (!tab || item.tabs.some(heading => heading.id === tab)) && path.split('/').length <= 4) {
    return `chapitre/${id}/${tab || item.tabs[0].id}`
  }
  return `page:${rubrics[path] || path}`
}
