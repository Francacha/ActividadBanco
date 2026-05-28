import { useState } from 'react'
import logo from './assets/logobancosinfond.png'
import './Login.css'

const CREDENTIALS = { dni: '11222333', usuario: 'admin', clave: 'prueba123' }

interface LoginProps {
  onLogin: () => void
}

export default function Login({ onLogin }: LoginProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [docType, setDocType] = useState('DNI')
  const [docNumber, setDocNumber] = useState('')
  const [usuario, setUsuario] = useState('')
  const [clave, setClave] = useState('')
  const [recordar, setRecordar] = useState(true)
  const [error, setError] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (
      docNumber === CREDENTIALS.dni &&
      usuario === CREDENTIALS.usuario &&
      clave === CREDENTIALS.clave
    ) {
      setError('')
      onLogin()
    } else {
      setError('DNI, usuario o contraseña incorrectos.')
    }
  }

  return (
    <div className="login-wrapper">
      {/* ── LEFT PANEL ── */}
      <div className="login-left">
        <div className="login-left-overlay" />
        <div className="login-left-center">
          <div className="login-left-arc">A R C</div>
          <img src={logo} alt="Logo Banco ARC" className="login-left-logo" />
        </div>

        <div className="login-left-cards">
          {/* Card: App */}
          <div className="login-card">
            <div className="card-icon-wrap">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                <line x1="12" y1="18" x2="12.01" y2="18" />
              </svg>
            </div>
            <div className="card-text">
              <strong>Descargá la app Banco ARC</strong>
              <p>Operá más simple, más ágil, más vos.</p>
            </div>
            <div className="card-qr">
              <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                {/* QR pattern simplified */}
                <rect x="10" y="10" width="30" height="30" fill="none" stroke="#333" strokeWidth="5" />
                <rect x="18" y="18" width="14" height="14" fill="#333" />
                <rect x="60" y="10" width="30" height="30" fill="none" stroke="#333" strokeWidth="5" />
                <rect x="68" y="18" width="14" height="14" fill="#333" />
                <rect x="10" y="60" width="30" height="30" fill="none" stroke="#333" strokeWidth="5" />
                <rect x="18" y="68" width="14" height="14" fill="#333" />
                <rect x="60" y="60" width="8" height="8" fill="#333" />
                <rect x="72" y="60" width="8" height="8" fill="#333" />
                <rect x="60" y="72" width="8" height="8" fill="#333" />
                <rect x="84" y="72" width="8" height="8" fill="#333" />
                <rect x="72" y="84" width="8" height="8" fill="#333" />
              </svg>
            </div>
          </div>

          {/* Card: Security */}
          <div className="login-card">
            <div className="card-icon-wrap">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <div className="card-text">
              <strong>¿Cómo evitar estafas?</strong>
              <p>Nunca te pediremos el token para ingresar a la app o al home banking.</p>
              <button className="link-teal" style={{ fontSize: 12, marginTop: 4 }}>ver más</button>
            </div>
            <div className="card-photo">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div className="login-right">
        <button className="login-help" type="button">
          Ayuda
          <span className="login-help-icon">?</span>
        </button>

        <div className="login-body">
          <div className="login-logo">BANCO ARC</div>

          <form className="login-form" onSubmit={handleSubmit}>
            {/* DNI + document number */}
            <div className="input-group">
              <select
                value={docType}
                onChange={e => setDocType(e.target.value)}
                aria-label="Tipo de documento"
              >
                <option>DNI</option>
                <option>PASAPORTE</option>
                <option>CI</option>
              </select>
              <input
                type="text"
                placeholder="Número de documento"
                value={docNumber}
                onChange={e => setDocNumber(e.target.value)}
                aria-label="Número de documento"
              />
            </div>

            {/* Usuario */}
            <input
              className="input-solo"
              type="text"
              placeholder="Usuario"
              value={usuario}
              onChange={e => setUsuario(e.target.value)}
              aria-label="Usuario"
            />

            {/* Clave */}
            <div className="input-password">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Clave"
                value={clave}
                onChange={e => setClave(e.target.value)}
                aria-label="Clave"
              />
              <button
                type="button"
                className="btn-eye"
                onClick={() => setShowPassword(v => !v)}
                aria-label={showPassword ? 'Ocultar clave' : 'Mostrar clave'}
              >
                {showPassword ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
                    <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                )}
              </button>
            </div>

            {/* Recordar */}
            <div className="checkbox-row">
              <input
                type="checkbox"
                id="recordar"
                checked={recordar}
                onChange={e => setRecordar(e.target.checked)}
              />
              <label htmlFor="recordar">Recordar documento y usuario</label>
            </div>

            {/* Error */}
            {error && <p className="login-error">{error}</p>}

            {/* Ingresar */}
            <button type="submit" className="btn-submit">
              Ingresar
            </button>

            {/* Recover link */}
            <div className="link-center">
              <button type="button" className="link-teal">
                Recuperar mi usuario o clave
              </button>
            </div>

            {/* First time */}
            <div className="first-time">
              <p>¿Ingresás por primera vez?</p>
              <button type="button" className="link-teal">
                Creá tu usuario y clave
              </button>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="login-footer">
          <span>Encontranos en nuestras redes</span>
          <div className="social-icons">
            {/* X / Twitter */}
            <button className="social-icon-btn" type="button" aria-label="X (Twitter)">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.264 5.638 5.9-5.638zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </button>
            {/* Instagram */}
            <button className="social-icon-btn" type="button" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </button>
            {/* Facebook */}
            <button className="social-icon-btn" type="button" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
