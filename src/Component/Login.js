import React, { useEffect, useState } from 'react'


// Self-contained LoginPage component
// Class and id names are plain, readable (container, login-card, form, input, btn, etc.)
// This file injects small CSS into <head> so you can paste and run it directly in any CRA/Vite React app.

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // inject simple styles once
    const styleId = 'login-page-styles'
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style')
      style.id = styleId
      style.innerHTML = `
      
      `
      document.head.appendChild(style)
    }
  }, [])

  function validate() {
    setError('')
    if (!email) return 'Please enter your email.'
    // simple email check
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return 'Please enter a valid email.'
    if (!password) return 'Please enter your password.'
    if (password.length < 6) return 'Password must be at least 6 characters.'
    return ''
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const err = validate()
    if (err) {
      setError(err)
      return
    }
    setLoading(true)
    setError('')

    // simulate login request
    await new Promise((res) => setTimeout(res, 900))

    setLoading(false)
    // demo: success if email contains "vimal" otherwise fail
    if (email.toLowerCase().includes('vimal')) {
      alert('Login successful — welcome!')
      // clear fields
      setEmail('')
      setPassword('')
    } else {
      setError('Invalid credentials. (demo)')
    }
  }

  return (
    <div className="container">
      <div id="login-card">
        <h2 className="title">Sign in to your account</h2>
        <p className="subtitle">Enter your class/id (use normal names) and password to continue.</p>

        <form className="form" onSubmit={handleSubmit} id="login-form">
          <div>
            <label className="label" htmlFor="email-input">Class / ID</label>
            <input
              id="email-input"
              className="input"
              type="text"
              placeholder="enter your name/number"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
            />
          </div>

          <div>
            <label className="label" htmlFor="password-input">Password</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                id="password-input"
                className="input"
                type={showPassword ? 'text' : 'password'}
                placeholder="Your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                style={{ flex: 1 }}
              />
              <button
                type="button"
                className="btn"
                id="show-password-btn"
                onClick={() => setShowPassword((s) => !s)}
                style={{ width: 110, background: '#111827' }}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <div className="row">
            <label className="checkbox">
              <input id="remember" type="checkbox" /> Remember me
            </label>
            <span className="link" id="forgot-link" onClick={() => alert('Demo: forgot password flow')}>Forgot?</span>
          </div>

          {error && <div className="error" id="form-error">{error}</div>}

          <button className="btn" type="submit" id="submit-btn" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
          </button>

          <div className="divider" />

          <div className="small">Don't have an account? <span className="link" id="signup-link" onClick={() => alert('Demo: signup')}>Sign up</span></div>
        </form>
      </div>
    </div>
  )
}
