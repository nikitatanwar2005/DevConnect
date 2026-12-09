import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, UserRoundPlus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { authApi, getApiErrorMessage } from '../services/api.js'

function Register() {
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setNotice('')
    setError('')
    setIsSubmitting(true)

    const form = event.currentTarget
    const formData = new FormData(event.currentTarget)

    try {
      await authApi.register({
        name: formData.get('name'),
        email: formData.get('email'),
        password: formData.get('password'),
      })
      setNotice('Your account was created. Sign in to continue.')
      form.reset()
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'Account creation failed. Please try again.'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container auth-shell">
      <Link to="/" className="back-link"><ArrowLeft size={16} /> Back to portfolio</Link>
      <section className="auth-card">
        <div className="auth-card__icon"><UserRoundPlus size={21} /></div>
        <p className="eyebrow">Make it yours</p>
        <h1>Create your account.</h1>
        <p className="auth-card__intro">A home for your work, your story, and what you’re building next.</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="register-name">Full name</label>
          <input id="register-name" name="name" type="text" autoComplete="name" placeholder="Your full name" required />
          <label htmlFor="register-email">Email address</label>
          <input id="register-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
          <label htmlFor="register-password">Password</label>
          <input id="register-password" name="password" type="password" autoComplete="new-password" placeholder="At least 8 characters" minLength="8" required />
          <button type="submit" className="button button--full" disabled={isSubmitting}>
            {isSubmitting ? 'Creating account…' : 'Create account'}
            {!isSubmitting && <ArrowUpRight size={16} />}
          </button>
        </form>
        {error && <p className="form-error" role="alert">{error}</p>}
        {notice && <p className="form-notice" role="status">{notice} <Link to="/login">Sign in</Link></p>}
        <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
      </section>
    </div>
  )
}

export default Register
