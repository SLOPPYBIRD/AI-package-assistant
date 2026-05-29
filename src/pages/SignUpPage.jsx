import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  location: '',
  password: '',
}

function validate(form) {
  const errors = {}

  if (!form.name.trim()) errors.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Enter a valid email.'
  if (!/^[0-9]{10}$/.test(form.phone.trim())) errors.phone = 'Enter a 10-digit phone number.'
  if (!form.location.trim()) errors.location = 'Enter your city or event location.'
  if (form.password.length < 6) errors.password = 'Password should be at least 6 characters.'

  return errors
}

function SignUpPage() {
  const navigate = useNavigate()
  const { signUp } = useAuth()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [accountError, setAccountError] = useState('')

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setAccountError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) return

    const result = signUp(form)

    if (!result.ok) {
      setAccountError(result.message)
      return
    }

    navigate('/assistant')
  }

  return (
    <section className="auth-page">
      <div className="auth-card wide">
        <p className="eyebrow">Plan with SLV Events</p>
        <h1>Create your account.</h1>
        <p>Save your contact details so future recommendations start faster.</p>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <label>
              Full name
              <input name="name" type="text" value={form.name} onChange={updateField} />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </label>
            <label>
              Email address
              <input name="email" type="email" value={form.email} onChange={updateField} />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </label>
            <label>
              Phone number
              <input name="phone" type="tel" value={form.phone} onChange={updateField} />
              {errors.phone && <span className="error-text">{errors.phone}</span>}
            </label>
            <label>
              City / location
              <input name="location" type="text" value={form.location} onChange={updateField} />
              {errors.location && <span className="error-text">{errors.location}</span>}
            </label>
          </div>

          <label>
            Password
            <input
              minLength="6"
              name="password"
              type="password"
              value={form.password}
              onChange={updateField}
            />
            {errors.password && <span className="error-text">{errors.password}</span>}
          </label>

          {accountError && <span className="error-text">{accountError}</span>}

          <button className="primary-button form-submit" type="submit">
            Create Account
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/signin">Sign in</Link>
        </p>
      </div>
    </section>
  )
}

export default SignUpPage
