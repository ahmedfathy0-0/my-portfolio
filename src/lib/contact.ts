export interface ContactValues {
  name: string
  email: string
  message: string
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  if (!values.name.trim()) errors.name = 'Enter your name.'
  if (!EMAIL.test(values.email.trim())) errors.email = 'Enter an email address like name@example.com.'
  if (!values.message.trim()) errors.message = 'Write a message.'
  return errors
}
