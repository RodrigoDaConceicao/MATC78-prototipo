import type { ReactNode } from 'react'
import NavBar from './NavBar'
import type { Usuario } from '../data/mock'

interface LayoutProps {
  usuario: Usuario
  onSair: () => void
  nav: { id: string; label: string }[]
  activeNav: string
  onNav: (id: string) => void
  children: ReactNode
}

export default function Layout({ usuario, onSair, nav, activeNav, onNav, children }: LayoutProps) {
  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-left">
          <h1>Auto Brain</h1>
          <span className="badge">Baixa fidelidade</span>
        </div>
        <NavBar usuario={usuario} onSair={onSair} />
      </header>
      <nav className="app-nav">
        {nav.map((item) => (
          <button key={item.id} className={item.id === activeNav ? 'active' : ''} onClick={() => onNav(item.id)}>
            {item.label}
          </button>
        ))}
      </nav>
      <main className="app-main">{children}</main>
    </div>
  )
}
