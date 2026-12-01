import { describe, expect, it } from 'vitest'
import { filterProjects, parseField } from './projects'
import { monthIndex, placeSpan, packLanes } from './timeline'
import { validateContact } from './contact'
import { resolveTheme } from './theme'

describe('filterProjects', () => {
  const list = [
    { id: 'a', fields: ['web'] },
    { id: 'b', fields: ['hardware', 'ai'] },
  ] as const
  it('returns everything for "all"', () => {
    expect(filterProjects(list, 'all').map((p) => p.id)).toEqual(['a', 'b'])
  })
  it('matches a project on any of its fields', () => {
    expect(filterProjects(list, 'ai').map((p) => p.id)).toEqual(['b'])
  })
})

describe('timeline', () => {
  it('counts months from year zero', () => {
    expect(monthIndex('2022-03') - monthIndex('2022-01')).toBe(2)
    expect(monthIndex('2023-01') - monthIndex('2022-12')).toBe(1)
  })
  it('places a span as percentages, including its last month', () => {
    expect(placeSpan({ start: '2022-01', end: '2022-12' }, '2022-01', '2023-12')).toEqual({ left: 0, width: 50 })
  })
  it('clips spans to the visible range', () => {
    expect(placeSpan({ start: '2020-01', end: '2030-01' }, '2022-01', '2023-12')).toEqual({ left: 0, width: 100 })
  })
  it('moves overlapping spans to a new lane and reuses free lanes', () => {
    const lanes = packLanes([
      { id: 'a', start: '2022-01', end: '2022-06' },
      { id: 'b', start: '2022-06', end: '2022-09' },
      { id: 'c', start: '2022-07', end: '2022-08' },
    ])
    expect(lanes.map((lane) => lane.map((s) => s.id))).toEqual([['a', 'c'], ['b']])
  })
})

describe('validateContact', () => {
  const ok = { name: 'Sara', email: 'sara@example.com', message: 'Hello there' }
  it('accepts a complete message', () => {
    expect(validateContact(ok)).toEqual({})
  })
  it('rejects blank fields', () => {
    expect(Object.keys(validateContact({ name: ' ', email: '', message: '\n' }))).toEqual(['name', 'email', 'message'])
  })
  it('rejects a malformed email', () => {
    expect(validateContact({ ...ok, email: 'sara@example' })).toHaveProperty('email')
  })
})

describe('resolveTheme', () => {
  it('keeps a stored choice', () => {
    expect(resolveTheme('light')).toBe('light')
  })
  it('starts dark for missing or bad values', () => {
    expect(resolveTheme(null)).toBe('dark')
    expect(resolveTheme('purple')).toBe('dark')
  })
})

describe('parseField', () => {
  it('reads a known field from the query string', () => {
    expect(parseField('?field=ai')).toBe('ai')
  })
  it('falls back to all', () => {
    expect(parseField('')).toBe('all')
    expect(parseField('?field=nope')).toBe('all')
    expect(parseField('?field=toString')).toBe('all')
  })
})
