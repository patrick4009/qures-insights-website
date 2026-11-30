import { useState } from 'react'
import { supabase } from '../lib/supabase'

const EMPTY = { name: '', company: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState('idle')

  function set(field) {
    return e => setForm(f => ({ ...f, [field]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    const { error } = await supabase
      .from('contact_submissions')
      .insert([{ name: form.name, company: form.company, email: form.email, message: form.message }])

    if (error) {
      console.error(error)
      setStatus('error')
    } else {
      setStatus('done')
      setForm(EMPTY)
    }
  }

  return (
    <section className="section" id="contact">
      <div className="container">
        <span className="eyebrow">Request a demo</span>
        <h2 className="h2">Let's talk about<br />your next brief.</h2>
        <p className="body-lg">Tell us what you're trying to learn and we'll show you how QuRes can get you there faster.</p>

        <div className="contact-form-wrap">
          {status === 'done' ? (
            <div className="contact-success">
              <div className="contact-success-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <p style={{ fontWeight: 700, fontSize: 20, letterSpacing: '-0.01em', color: '#fff' }}>Message received.</p>
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 15 }}>We'll be in touch shortly.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="cf-name">Name</label>
                  <input id="cf-name" className="input" placeholder="Your name" required value={form.name} onChange={set('name')} />
                </div>
                <div className="field">
                  <label htmlFor="cf-company">Company</label>
                  <input id="cf-company" className="input" placeholder="Acme Inc." required value={form.company} onChange={set('company')} />
                </div>
              </div>
              <div className="field">
                <label htmlFor="cf-email">Work email</label>
                <input id="cf-email" type="email" className="input" placeholder="you@company.com" required value={form.email} onChange={set('email')} />
              </div>
              <div className="field">
                <label htmlFor="cf-message">What are you trying to learn?</label>
                <textarea id="cf-message" className="textarea" placeholder="Tell us about your research goals — the audience, the questions, the timeline." rows={4} value={form.message} onChange={set('message')} />
              </div>
              {status === 'error' && (
                <p style={{ color: '#ff6b6b', fontSize: 13 }}>Something went wrong — please try again.</p>
              )}
              <button type="submit" className="btn btn-primary" disabled={status === 'sending'} style={{ opacity: status === 'sending' ? 0.6 : 1 }}>
                {status === 'sending' ? 'Sending…' : 'Send message →'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
