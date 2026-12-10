import { projects as rawProjects } from '../data/portfolioData.js'

const analyticsTags = new Set(['GA4', 'GTM', 'Analytics', 'Shopify Analytics', 'Reporting'])

function normalizeCategory(category) {
  const lower = category.toLowerCase()
  if (lower.startsWith('analytics') || lower.startsWith('e-commerce analytics')) {
    return 'Analytics'
  }
  return 'Shopify'
}

export const projects = rawProjects.map((project) => ({
  ...project,
  liveUrl: project.liveUrl || project.url || project.link || '',
  discipline: normalizeCategory(project.category),
  tagList: Array.isArray(project.tags)
    ? project.tags
    : project.tags
        .split('/')
        .map((t) => t.trim())
        .filter(Boolean),
}))

export const workFilters = ['All', 'Shopify', 'CRO', 'Analytics']

export function matchesFilter(project, filter) {
  switch (filter) {
    case 'All':
      return true
    case 'Shopify':
      return project.discipline === 'Shopify'
    case 'CRO':
      return project.tagList.includes('CRO')
    case 'Analytics':
      return (
        project.discipline === 'Analytics' ||
        project.tagList.some((tag) => analyticsTags.has(tag))
      )
    default:
      return true
  }
}

