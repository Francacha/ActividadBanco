import './Dashboard.css'

const menuItems = [
  {
    label: 'Cuenta Bancaria',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18" />
      </svg>
    ),
  },
  {
    label: 'Crédito',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
  },
  {
    label: 'Inversiones',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
  },
  {
    label: 'Banca Central',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    label: 'Seguros',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    label: 'Recarga de Celular',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
  },
  {
    label: 'Tu Seguridad',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
]

const quickActions = [
  {
    label: 'Transferencias',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="17 1 21 5 17 9" />
        <path d="M3 11V9a4 4 0 014-4h14" />
        <polyline points="7 23 3 19 7 15" />
        <path d="M21 13v2a4 4 0 01-4 4H3" />
      </svg>
    ),
  },
  {
    label: 'Pagos',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    ),
  },
  {
    label: 'Inversiones',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
  },
  {
    label: 'Tarjetas',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
      </svg>
    ),
  },
  {
    label: 'Gift Card',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 12 20 22 4 22 4 12" />
        <rect x="2" y="7" width="20" height="5" />
        <line x1="12" y1="22" x2="12" y2="7" />
        <path d="M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7z" />
        <path d="M12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z" />
      </svg>
    ),
  },
  {
    label: 'Seguros',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
]

const categories = [
  {
    label: 'Casa',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    label: 'Entretenimento',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
      </svg>
    ),
  },
  {
    label: 'Tecnologia',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
  },
  {
    label: 'Transporte',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="2" />
        <path d="M16 8h4l3 5v3h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
  {
    label: 'Deporte',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M4.93 4.93l4.24 4.24" />
        <path d="M14.83 9.17l4.24-4.24" />
        <path d="M14.83 14.83l4.24 4.24" />
        <path d="M9.17 14.83l-4.24 4.24" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
  },
]

const barData = [
  { month: 'abr', green: 38, red: 22 },
  { month: 'mai', green: 28, red: 18 },
  { month: 'jun', green: 44, red: 26 },
  { month: 'jul', green: 52, red: 30 },
  { month: 'ago', green: 36, red: 20 },
  { month: 'set', green: 60, red: 38 },
]

const ChevronRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
)

const EyeOff = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
    <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
)

const ArrowRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
)

interface DashboardProps {
  onLogout: () => void
}

export default function Dashboard({ onLogout }: DashboardProps) {
  return (
    <div className="db-wrapper">

      {/* ── HEADER ── */}
      <header className="db-header">
        <div className="db-logo">
          <span className="db-logo-name">ARC</span>
          <span className="db-logo-sub">Siempre cerca tuyo</span>
        </div>
        <div className="db-header-actions">
          <button className="db-btn-outline">Simulador de prestamos</button>
          <div className="db-avatar" onClick={onLogout} title="Cerrar sesión" style={{ cursor: 'pointer' }}>ARC</div>
        </div>
      </header>

      <div className="db-orange-bar" />

      {/* ── BODY ── */}
      <div className="db-body">

        {/* ── SIDEBAR ── */}
        <aside className="db-sidebar">

          {/* Balance */}
          <div className="db-balance-card">
            <div className="db-balance-header">
              <span className="db-balance-label">Saldo en cuenta:</span>
              <button className="db-eye-btn" type="button" aria-label="Ocultar saldo">
                <EyeOff />
              </button>
            </div>
            <div className="db-balance-amount" />
            <button className="db-btn-invest" type="button">
              Ver Total Invertido
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
              </svg>
            </button>
          </div>

          {/* Menu */}
          <div className="db-menu-card">
            {menuItems.map(item => (
              <button key={item.label} className="db-menu-item" type="button">
                <span className="db-menu-icon">{item.icon}</span>
                <span className="db-menu-label">{item.label}</span>
                <span className="db-menu-chevron"><ChevronRight /></span>
              </button>
            ))}
          </div>

          {/* Help */}
          <div className="db-help-card">
            <div className="db-help-avatar">🙂</div>
            <div className="db-help-text">
              <p>Hola Usuario.</p>
              <p>Necesita Ayuda?</p>
            </div>
            <button className="db-help-arrow" type="button" aria-label="Ajuda">
              <ArrowRight />
            </button>
          </div>
        </aside>

        {/* ── MAIN ── */}
        <main className="db-main">

          {/* Quick actions */}
          <div className="db-quick-actions">
            {quickActions.map(action => (
              <button key={action.label} className="db-action-item" type="button">
                <div className="db-action-icon">{action.icon}</div>
                <span className="db-action-label">{action.label}</span>
              </button>
            ))}
          </div>

          {/* Cards row */}
          <div className="db-cards-row">

            {/* Extrato */}
            <div className="db-card">
              <div className="db-card-header">
                <div className="db-card-title">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                  </svg>
                  Extrato
                </div>
                <button className="db-card-eye" type="button"><EyeOff /></button>
              </div>
              <div className="db-extrato-body">
                <div className="db-bar-chart">
                  {barData.map(b => (
                    <div key={b.month} className="db-bar-group">
                      <div className="db-bar-pair">
                        <div className="db-bar green" style={{ height: `${b.green * 0.8}px` }} />
                        <div className="db-bar red" style={{ height: `${b.red * 0.8}px` }} />
                      </div>
                      <span className="db-bar-label">{b.month}</span>
                    </div>
                  ))}
                </div>
                <div className="db-extrato-values">
                  <div className="db-extrato-row">
                    <div className="db-extrato-type">Ganancia</div>
                    <div className="db-extrato-value green">$ 7.868,75</div>
                  </div>
                  <div className="db-extrato-row">
                    <div className="db-extrato-type">Gastos</div>
                    <div className="db-extrato-value red">$ 3.366,45</div>
                  </div>
                </div>
              </div>
            </div>

            {/* MasterCard */}
            <div className="db-card">
              <div className="db-card-header">
                <div className="db-card-title">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1" y="4" width="22" height="16" rx="2" />
                    <line x1="1" y1="10" x2="23" y2="10" />
                  </svg>
                  MasterCard 8430
                </div>
                <div style={{ position: 'relative', display: 'inline-block' }}>
                  <div className="db-notification-dot" style={{ position: 'absolute', top: -4, right: -4, width: 10, height: 10, borderRadius: '50%', background: '#ff6b00', border: '2px solid white' }} />
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 01-3.46 0" />
                  </svg>
                </div>
              </div>
              <div className="db-mastercard-body">
                <div className="db-card-illustration">
                  <div className="db-person">
                    <div className="db-person-head" />
                    <div className="db-person-body" />
                  </div>
                  <div className="db-cc" />
                </div>
                <div className="db-mastercard-info">
                  <div className="db-card-name">MasterCard</div>
                  <p>¡Tu tarjeta  MasterCard y no tiene cuota anual!</p>
                </div>
              </div>
            </div>

            {/* Plataforma Aberta */}
            <div className="db-card">
              <div className="db-card-header">
                <div className="db-card-title">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                    <polyline points="16 7 22 7 22 13" />
                  </svg>
                  Plataforma Abierta
                </div>
                <button className="db-card-eye" type="button"><EyeOff /></button>
              </div>
              <div className="db-invest-body">
                <div className="db-invest-values">
                  <div>
                    <div className="db-invest-label">Total Invertido</div>
                    <div className="db-invest-amount">$1.300.400</div>
                  </div>
                  <div>
                    <div className="db-invest-label">Evolucion por mes</div>
                    <div className="db-invest-growth">↑ 29,08%</div>
                  </div>
                </div>
                <svg className="db-line-chart" viewBox="0 0 200 48" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4caf50" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#4caf50" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0 38 C20 36 30 28 50 24 C70 20 80 30 100 22 C120 14 130 18 150 10 C165 4 180 8 200 4" fill="none" stroke="#4caf50" strokeWidth="2" />
                  <path d="M0 38 C20 36 30 28 50 24 C70 20 80 30 100 22 C120 14 130 18 150 10 C165 4 180 8 200 4 L200 48 L0 48 Z" fill="url(#lineGrad)" />
                  {[[0,38],[50,24],[100,22],[150,10],[200,4]].map(([x, y], i) => (
                    <circle key={i} cx={x} cy={y} r="3" fill="#4caf50" />
                  ))}
                </svg>
                <div className="db-chart-labels">
                  {['abr','mai','jun','jul','ago','set'].map(m => (
                    <span key={m}>{m}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Shopping */}
          <div className="db-shopping-row">
            <div className="db-shopping-promo">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
              </svg>
              <div className="db-shopping-promo-text">
                <strong>Shopping</strong>
                <small>¡Aprovecha los productos con reembolso!</small>
              </div>
              <button className="db-shopping-arrow" type="button">
                <ArrowRight />
              </button>
            </div>
            <div className="db-divider" />
            <div className="db-shopping-categories">
              {categories.map(cat => (
                <button key={cat.label} className="db-category-item" type="button">
                  <div className="db-category-icon">{cat.icon}</div>
                  <span className="db-category-label">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Promo banners */}
          <div className="db-promos">
            <div className="db-promo-banner">
              <div className="db-promo-title">Home Banco ARC</div>
              <ul className="db-promo-features">
                <li>Tasa fija 1%</li>
                <li>Hasta 84 meses para pagar.</li>
              </ul>
              <button className="db-promo-btn" type="button">Solicitar ahora</button>
            </div>
            <div className="db-promo-banner">
              <div className="db-promo-title">Solicita tu tarjeta prepaga</div>
              <div className="db-promo-highlight">BANCO ARC<br/>Simepre cerca tuyo</div>
              <ul className="db-promo-features">
                <li></li>
              </ul>
              <button className="db-promo-btn" type="button">Solicitar agora</button>
            </div>
          </div>

        </main>
      </div>

      {/* ── FOOTER ── */}
      <footer className="db-footer">
        <div className="db-footer-contact">
          <a href="#">Contactenos</a>
          <p>Horario de Atencion: 08:00h a 08:30h.</p>
        </div>
        <div className="db-footer-legal">
          <div className="db-footer-legal-left">
            <p><strong>Para reclamos a Agustin Abba</strong></p>
            <p>Atencion al cliente: 0800 / 5678 / 8578</p>
            <p>Derechos reservados BANCO ARC</p>
          </div>
          <div className="db-footer-copyright">© Todos os direitos reservados</div>
        </div>
      </footer>

    </div>
  )
}
