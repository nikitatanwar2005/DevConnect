import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, LockKeyhole } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { authApi, getApiErrorMessage } from '../services/api.js'

function Login() {
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    const formData = new FormData(event.currentTarget)

    try {
      const { user } = await authApi.login({
        email: formData.get('email'),
        password: formData.get('password'),
      })
      navigate(user.role === 'admin' ? '/admin' : '/')
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'Sign-in failed. Please try again.'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container auth-shell">
      <Link to="/" className="back-link"><ArrowLeft size={16} /> Back to portfolio</Link>
      <section className="auth-card">
        <div className="auth-card__icon"><LockKeyhole size={21} /></div>
        <p className="eyebrow">Welcome back</p>
        <h1>Sign in to your account.</h1>
        <p className="auth-card__intro">Manage your portfolio and keep your work up to date.</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="login-email">Email address</label>
          <input id="login-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
          <label htmlFor="login-password">Password</label>
          <input id="login-password" name="password" type="password" autoComplete="current-password" placeholder="Enter your password" minLength="8" required />
          <button type="submit" className="button button--full" disabled={isSubmitting}>
            {isSubmitting ? 'Signing in…' : 'Sign in'}
            {!isSubmitting && <ArrowUpRight size={16} />}
          </button>
        </form>
        {error && <p className="form-error" role="alert">{error}</p>}
        <p className="auth-switch">New to DevConnect? <Link to="/register">Create an account</Link></p>
      </section>
    </div>
  )
}

export default Login
