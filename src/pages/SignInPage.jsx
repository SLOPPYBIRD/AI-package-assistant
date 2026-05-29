import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'

function SignInPage() {
  const navigate = useNavigate()
  const { signIn } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (form.password.length < 6) {
      setError('Password should be at least 6 characters.')
      return
    }

    const result = signIn(form)

    if (!result.ok) {
      setError(result.message)
      return
    }

    navigate('/assistant')
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <p className="eyebrow">Welcome back</p>
        <h1>Sign in to continue your event plan.</h1>
        <p>Your saved contact details and latest event enquiry will be ready in the assistant.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Email address
            <input name="email" type="email" value={form.email} onChange={updateField} required />
          </label>
          <label>
            Password
            <input
              minLength="6"
              name="password"
              type="password"
              value={form.password}
              onChange={updateField}
              required
            />
          </label>

          {error && <span className="error-text">{error}</span>}

          <button className="primary-button form-submit" type="submit">
            Sign In
          </button>
        </form>

        <p className="auth-switch">
          New to SLV Events? <Link to="/signup">Create an account</Link>
        </p>
      </div>
    </section>
  )
}

export default SignInPage
