import { useState, type SubmitEvent } from 'react'
import { profile } from '../data/profile'
import { Reveal } from './Reveal'
import { validateContact, type ContactErrors, type ContactValues } from '../lib/contact'
import { sendMessage } from '../lib/send'

const EMPTY: ContactValues = { name: '', email: '', message: '' }
const LABELS: Record<keyof ContactValues, string> = { name: 'Name', email: 'Email', message: 'Message' }
type Status = 'idle' | 'sending' | 'sent' | 'failed'

export function Contact() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<Status>('idle')

  async function submit(event: SubmitEvent) {
    event.preventDefault()
    const found = validateContact(values)
    setErrors(found)
    const [firstInvalid] = Object.keys(found)
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus()
      return
    }
    setStatus('sending')
    try {
      await sendMessage(values)
      setValues(EMPTY)
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  function field(name: keyof ContactValues) {
    return {
      id: name,
      name,
      value: values[name],
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? `${name}-error` : undefined,
      onChange: (event: { target: { value: string } }) => setValues({ ...values, [name]: event.target.value }),
    }
  }

  function error(name: keyof ContactValues) {
    return errors[name] && <p className="field-error" id={`${name}-error`}>{errors[name]}</p>
  }

  return (
    <section className="contact" id="contact">
      <div className="wrap"><Reveal className="contact-grid">
      <div className="contact-text">
        <Reveal kind="title"><h2>Contact</h2></Reveal>
        <p>I’m based in {profile.location}. Use the form, or email me directly.</p>
        <p className="email"><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
        <p className="links">
          {profile.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>)}
        </p>
      </div>
      <form onSubmit={submit} noValidate>
        <div><label htmlFor="name">{LABELS.name}</label><input autoComplete="name" {...field('name')} />{error('name')}</div>
        <div><label htmlFor="email">{LABELS.email}</label><input type="email" autoComplete="email" spellCheck={false} {...field('email')} />{error('email')}</div>
        <div><label htmlFor="message">{LABELS.message}</label><textarea rows={5} {...field('message')} />{error('message')}</div>
        <button className="button" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p role="status">
          {status === 'sent' && 'Message sent. Thank you.'}
          {status === 'failed' && `The message wasn’t sent. Try again, or email ${profile.email}.`}
        </p>
      </form>
      </Reveal></div>
    </section>
  )
}
