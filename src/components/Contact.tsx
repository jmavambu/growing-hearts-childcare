import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import {
  Check,
  Clock,
  Copy,
  Heart,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { center } from '../data'

type FormState = {
  name: string
  email: string
  phone: string
  age: string
  date: string
  message: string
}

const emptyForm: FormState = {
  name: '',
  email: '',
  phone: '',
  age: '',
  date: '',
  message: '',
}

type FormStatus = 'idle' | 'ready' | 'copied'

async function copyText(text: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }

  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  document.body.removeChild(textarea)
}

export function Contact() {
  const [form, setForm] = useState<FormState>(emptyForm)
  const [status, setStatus] = useState<FormStatus>('idle')

  const today = new Date().toISOString().split('T')[0]

  const composed = useMemo(() => {
    const name = form.name.trim() || 'a family'
    const subject = `Tour request from ${name}`
    const lines = [
      'Hi Growing Hearts team,',
      '',
      "I'd love to schedule a tour of Growing Hearts Childcare. Here are my details:",
      '',
      `Parent/guardian: ${form.name.trim() || '—'}`,
      `Email: ${form.email.trim() || '—'}`,
      `Phone: ${form.phone.trim() || 'Not provided'}`,
      `Child's age: ${form.age || '—'}`,
      `Preferred tour date: ${form.date || 'Flexible'}`,
      '',
      'Message:',
      form.message.trim() || '—',
      '',
      'Thank you!',
    ]
    const body = lines.join('\n')

    return {
      subject,
      body,
      plain: `To: ${center.email}\nSubject: ${subject}\n\n${body}`,
      mailto: `mailto:${center.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    }
  }, [form])

  const updateField = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    if (status === 'copied') setStatus('ready')
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('ready')
    window.setTimeout(() => {
      window.location.href = composed.mailto
    }, 60)
  }

  const handleCopy = async () => {
    try {
      await copyText(composed.plain)
      setStatus('copied')
    } catch {
      setStatus('ready')
    }
  }

  return (
    <section className="section contact" id="tour">
      <div className="contact-blob contact-blob-1" aria-hidden="true" />
      <div className="contact-blob contact-blob-2" aria-hidden="true" />

      <div className="container">
        <div className="contact-head reveal">
          <p className="eyebrow">
            <Heart size={14} fill="currentColor" aria-hidden="true" />
            Come say hello
          </p>
          <h2 className="section-title">
            Let&rsquo;s start with <span className="accent-pink italic">a tour.</span>
          </h2>
          <p className="section-lead">
            Meet our director, see the classrooms, and ask anything on your mind. Call,
            text, or send a note—we would love to meet your family.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info reveal">
            <div className="info-card">
              <h3>Get in touch</h3>
              <ul className="info-list">
                <li>
                  <span className="info-icon c-pink" aria-hidden="true">
                    <Phone size={20} />
                  </span>
                  <div>
                    <small>Call or text</small>
                    <a href={center.phoneHref}>{center.phoneDisplay}</a>
                    <p className="info-extra">
                      Prefer to text?{' '}
                      <a className="inline-link" href={center.smsHref}>
                        Send a text message
                      </a>
                    </p>
                  </div>
                </li>
                <li>
                  <span className="info-icon c-teal" aria-hidden="true">
                    <Mail size={20} />
                  </span>
                  <div>
                    <small>Email</small>
                    <a className="email-link" href={`mailto:${center.email}`}>
                      {center.email.split('@')[0]}
                      <wbr />@{center.email.split('@')[1]}
                    </a>
                  </div>
                </li>
                <li>
                  <span className="info-icon c-sun" aria-hidden="true">
                    <MapPin size={20} />
                  </span>
                  <div>
                    <small>Visit</small>
                    <p className="info-address">
                      {center.addressLine1}
                      <br />
                      {center.addressLine2}
                    </p>
                    <a
                      className="inline-link"
                      href={center.directions}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Get directions <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <div className="hours-card">
              <div className="hours-head">
                <span className="info-icon c-plum" aria-hidden="true">
                  <Clock size={20} />
                </span>
                <div>
                  <h3>Center hours</h3>
                  <p>Open five days a week</p>
                </div>
              </div>
              <dl className="hours-list">
                <div>
                  <dt>Monday – Friday</dt>
                  <dd>6:30 AM – 5:30 PM</dd>
                </div>
                <div>
                  <dt>Saturday &amp; Sunday</dt>
                  <dd className="closed">Closed</dd>
                </div>
              </dl>
              <p className="hours-note">
                Call ahead and we will make sure someone is ready to show you around.
              </p>
            </div>
          </div>

          <div className="tour-card reveal d1">
            <div className="tour-card-head">
              <span className="tour-card-kicker">Tour request</span>
              <h3>Tell us a little about your family.</h3>
              <p>
                Share a few details and send your request straight to our inbox. We
                will follow up about tour times.
              </p>
            </div>

            <form className="tour-form" onSubmit={handleSubmit}>
              <div className="form-grid">
                <label className="form-field">
                  <span>
                    Parent&rsquo;s name <em aria-hidden="true">*</em>
                  </span>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="First and last name"
                    value={form.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    required
                  />
                </label>

                <label className="form-field">
                  <span>
                    Email address <em aria-hidden="true">*</em>
                  </span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(event) => updateField('email', event.target.value)}
                    required
                  />
                </label>

                <label className="form-field">
                  <span>Phone number</span>
                  <input
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    placeholder="(325) 555-0123"
                    value={form.phone}
                    onChange={(event) => updateField('phone', event.target.value)}
                  />
                </label>

                <label className="form-field">
                  <span>
                    Child&rsquo;s age <em aria-hidden="true">*</em>
                  </span>
                  <select
                    name="age"
                    value={form.age}
                    onChange={(event) => updateField('age', event.target.value)}
                    required
                  >
                    <option value="" disabled>
                      Select an age group
                    </option>
                    <option value="Infant (from 6 weeks)">Infant (from 6 weeks)</option>
                    <option value="Toddler">Toddler</option>
                    <option value="Preschool / Pre-K">Preschool / Pre-K</option>
                    <option value="School age">School age</option>
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </label>

                <label className="form-field is-full">
                  <span>Preferred tour date (optional)</span>
                  <input
                    type="date"
                    name="date"
                    min={today}
                    value={form.date}
                    onChange={(event) => updateField('date', event.target.value)}
                  />
                </label>

                <label className="form-field is-full">
                  <span>Anything we should know?</span>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Tell us about your child, your schedule, or any questions you have."
                    value={form.message}
                    onChange={(event) => updateField('message', event.target.value)}
                  />
                </label>
              </div>

              <div className="form-submit-row">
                <button type="submit" className="btn btn-primary btn-lg">
                  <Send size={18} aria-hidden="true" />
                  Send tour request
                </button>
                <p className="form-note">
                  This opens your email app with your note ready to send to{' '}
                  <a href={`mailto:${center.email}`}>{center.email}</a>.
                </p>
              </div>

              {status !== 'idle' && (
                <div className="form-status" role="status" aria-live="polite">
                  <span className="form-status-icon" aria-hidden="true">
                    <Check size={18} strokeWidth={3} />
                  </span>
                  <div>
                    <strong>
                      {status === 'copied'
                        ? 'Request copied!'
                        : 'Your email app should be opening…'}
                    </strong>
                    <p>
                      {status === 'copied'
                        ? `Paste it into an email to ${center.email} and send it when you are ready.`
                        : 'If nothing happens, copy your request or email us directly. We cannot wait to hear from you.'}
                    </p>
                    <div className="form-status-actions">
                      <a className="btn btn-primary btn-sm" href={composed.mailto}>
                        Open email app again
                      </a>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={handleCopy}
                      >
                        {status === 'copied' ? (
                          <>
                            <Check size={15} aria-hidden="true" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy size={15} aria-hidden="true" />
                            Copy request
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>

        <div className="map-card reveal">
          <iframe
            title="Map showing Growing Hearts Childcare at 2450 Maple St in Abilene, Texas"
            src={center.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="map-overlay">
            <span className="map-pin" aria-hidden="true">
              <MapPin size={20} />
            </span>
            <div className="map-overlay-text">
              <strong>Growing Hearts Childcare</strong>
              <span>{center.addressFull}</span>
            </div>
            <a
              className="btn btn-primary btn-sm"
              href={center.directions}
              target="_blank"
              rel="noreferrer"
            >
              Directions <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
