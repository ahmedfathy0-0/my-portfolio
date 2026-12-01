import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from './App'
import { ARTWORK } from './components/artwork'
import { projects } from './data/projects'
import { sendMessage } from './lib/send'

// The only network boundary: tests must never send a real email.
vi.mock('./lib/send', () => ({ sendMessage: vi.fn() }))
const send = vi.mocked(sendMessage)
beforeEach(() => {
  window.history.replaceState(null, '', '/')
  send.mockReset()
})

async function fillAndSend() {
  await userEvent.type(screen.getByLabelText('Name'), 'Sara')
  await userEvent.type(screen.getByLabelText('Email'), 'sara@example.com')
  await userEvent.type(screen.getByLabelText('Message'), 'Hello')
  await userEvent.click(screen.getByRole('button', { name: /send message/i }))
}

describe('App', () => {
  it('introduces both sides of the work', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Ahmed Fathy')
    expect(screen.getByRole('link', { name: /software cv/i })).toHaveAttribute('href', '/Ahmed-Fathy-Software-CV.pdf')
    expect(screen.getByRole('link', { name: /hardware cv/i })).toHaveAttribute('href', '/Ahmed-Fathy-Hardware-CV.pdf')
  })

  it('filters the project list by field', async () => {
    render(<App />)
    const list = screen.getByRole('region', { name: 'Project list' })
    expect(within(list).getAllByRole('listitem')).toHaveLength(projects.length)
    await userEvent.click(screen.getByRole('button', { name: /^hardware/i }))
    const expected = projects.filter((p) => p.fields.includes('hardware')).length
    expect(within(list).getAllByRole('listitem')).toHaveLength(expected)
    expect(window.location.search).toBe('?field=hardware')
  })

  it('opens and closes project details', async () => {
    render(<App />)
    await userEvent.click(screen.getByRole('button', { name: /details.*grand tide/i }))
    const dialog = screen.getByRole('dialog')
    expect(within(dialog).getByRole('heading', { name: 'Grand Tide' })).toBeVisible()
    await userEvent.click(within(dialog).getByRole('button', { name: /close/i }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('reports form errors without sending', async () => {
    render(<App />)
    await userEvent.click(screen.getByRole('button', { name: /send message/i }))
    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true')
    expect(send).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Name')).toHaveFocus()
  })

  it('clears the form after sending', async () => {
    send.mockResolvedValue()
    render(<App />)
    await fillAndSend()
    expect(await screen.findByText(/message sent/i)).toBeVisible()
    expect(screen.getByLabelText('Message')).toHaveValue('')
  })

  it('keeps the message when sending fails', async () => {
    send.mockRejectedValue(new Error('offline'))
    render(<App />)
    await fillAndSend()
    expect(await screen.findByText(/wasn’t sent/i)).toBeVisible()
    expect(screen.getByLabelText('Message')).toHaveValue('Hello')
  })

  it('shows the field named in the link', () => {
    window.history.replaceState(null, '', '/?field=ai')
    render(<App />)
    expect(screen.getByRole('button', { name: /^ai/i })).toHaveAttribute('aria-pressed', 'true')
  })

  it('opens a project from the stack', async () => {
    render(<App />)
    await userEvent.click(screen.getByRole('button', { name: 'Open CNN convolution accelerator' }))
    expect(within(screen.getByRole('dialog')).getByRole('heading', { name: 'CNN convolution accelerator' })).toBeVisible()
  })

  it('offers a skip link', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: /skip to content/i })).toHaveAttribute('href', '#main')
  })

  it('switches theme', async () => {
    render(<App />)
    const before = document.documentElement.dataset.theme
    await userEvent.click(screen.getByRole('button', { name: /theme/i }))
    expect(document.documentElement.dataset.theme).not.toBe(before)
  })
})

describe('project data', () => {
  it('has unique ids', () => {
    expect(new Set(projects.map((p) => p.id)).size).toBe(projects.length)
  })

  it('has a screenshot or a drawing for every project', () => {
    expect(projects.filter((p) => !p.image && !ARTWORK[p.id]).map((p) => p.id)).toEqual([])
  })
})
