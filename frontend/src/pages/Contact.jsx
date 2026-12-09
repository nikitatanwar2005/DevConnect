import { useState } from 'react'
import { ArrowUpRight, Check, Code2, Github, Lightbulb, Linkedin } from 'lucide-react'
import PageIntro from '../components/PageIntro.jsx'
import { contactApi, getApiErrorMessage } from '../services/api.js'

function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    const form = event.currentTarget
    const formData = new FormData(form)
    const name = formData.get('name')
    const message = formData.get('message')

    if (name.trim().length < 2 || message.trim().length < 10) {
      setError('Please enter a name with at least 2 characters and a message with at least 10.')
      return
    }

    setIsSubmitting(true)
    setSubmitted(false)

    try {
      await contactApi.submit({
        name,
        email: formData.get('email'),
        message,
      })
      setSubmitted(true)
      form.reset()
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'Your message could not be sent.'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container page-shell">
      <PageIntro
        eyebrow="Get in touch"
        title={<>Let’s make something<br /><span>good together.</span></>}
        description="Have a project, a question, or just want to say hi? My inbox is open."
      />
      <section className="contact-layout">
        <div className="contact-details">
          <p className="eyebrow">Start a conversation</p>
          <h2>Good things start with hello.</h2>
          <p>Have an idea or a question? Share it here, and I’ll be glad to hear from you.</p>
          <div className="contact-detail"><span><Code2 size={18} /></span><div><small>Development focus</small><strong>Full-stack web applications</strong></div></div>
          <div className="contact-detail"><span><Lightbulb size={18} /></span><div><small>What drives me</small><strong>Learning and problem-solving</strong></div></div>
          <div className="contact-socials">
            <a href="https://github.com" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <p className="eyebrow">Send a note</p>
          <label htmlFor="contact-name">Your name</label>
          <input id="contact-name" name="name" type="text" minLength={2} maxLength={80} autoComplete="name" placeholder="How should I address you?" required />
          <label htmlFor="contact-email">Email address</label>
          <input id="contact-email" name="email" type="email" maxLength={254} autoComplete="email" placeholder="you@example.com" required />
          <label htmlFor="contact-message">A little about your project</label>
          <textarea id="contact-message" name="message" rows="4" minLength={10} maxLength={5000} placeholder="What are you thinking about?" required />
          <button type="submit" className="button" disabled={isSubmitting}>
            {isSubmitting ? 'Sending…' : 'Send your message'}
            {!isSubmitting && <ArrowUpRight size={16} />}
          </button>
          {error && <p className="form-error" role="alert">{error}</p>}
          {submitted && <p className="form-notice" role="status"><Check size={17} /> Thanks! Your message has been received.</p>}
        </form>
      </section>
    </div>
  )
}

export default Contact
