import emailjs from '@emailjs/browser'
import type { ContactValues } from './contact'

/** EmailJS ids are public by design and safe to ship to the browser. */
export async function sendMessage(values: ContactValues): Promise<void> {
  await emailjs.send(
    'service_z3hvpac',
    'template_cin7h92',
    { from_name: values.name.trim(), from_email: values.email.trim(), to_name: 'Ahmed Fathy', phone: '', message: values.message.trim() },
    { publicKey: 'qAiZcr0joDBLz3PNK' },
  )
}
