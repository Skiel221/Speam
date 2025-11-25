import { useState } from 'react'
import '../styles/auth.css'

export default function Auth() {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    confirm: ''
  })

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h1 className="auth-title">{mode === 'login' ? 'Iniciar sesión' : 'Crear cuenta'}</h1>

        {mode === 'login' ? (
          <form className="auth-form" onSubmit={onSubmit}>
            <label className="auth-label" htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              className="auth-input"
              placeholder="tu@email.com"
              value={form.email}
              onChange={onChange}
              required
            />

            <label className="auth-label" htmlFor="password">Contraseña</label>
            <input
              id="password"
              name="password"
              type="password"
              className="auth-input"
              placeholder="••••••••"
              value={form.password}
              onChange={onChange}
              required
            />

            <button type="submit" className="auth-button primary">Iniciar sesión</button>

            <button
              type="button"
              className="auth-button secondary"
              onClick={() => setMode('register')}
            >
              Crear una cuenta
            </button>
          </form>
        ) : (
          <form className="auth-form" onSubmit={onSubmit}>
            <label className="auth-label" htmlFor="username">Nombre de usuario</label>
            <input
              id="username"
              name="username"
              type="text"
              className="auth-input"
              placeholder="usuario"
              value={form.username}
              onChange={onChange}
              required
            />

            <label className="auth-label" htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              className="auth-input"
              placeholder="tu@email.com"
              value={form.email}
              onChange={onChange}
              required
            />

            <label className="auth-label" htmlFor="password">Contraseña</label>
            <input
              id="password"
              name="password"
              type="password"
              className="auth-input"
              placeholder="••••••••"
              value={form.password}
              onChange={onChange}
              required
            />

            <label className="auth-label" htmlFor="confirm">Confirmar contraseña</label>
            <input
              id="confirm"
              name="confirm"
              type="password"
              className="auth-input"
              placeholder="••••••••"
              value={form.confirm}
              onChange={onChange}
              required
            />

            <button type="submit" className="auth-button primary">Registrarse</button>

            <button
              type="button"
              className="auth-button secondary"
              onClick={() => setMode('login')}
            >
              Volver a iniciar sesión
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
