export const FIELD_IDS = ['hardware', 'web', 'ai', 'systems'] as const
export type Field = (typeof FIELD_IDS)[number]

export function filterProjects<T extends { fields: readonly Field[] }>(projects: readonly T[], field: Field | 'all'): T[] {
  return projects.filter((project) => field === 'all' || project.fields.includes(field))
}

export function parseField(query: string): Field | 'all' {
  const value = new URLSearchParams(query).get('field')
  return FIELD_IDS.find((id) => id === value) ?? 'all'
}
