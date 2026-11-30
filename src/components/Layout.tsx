import type { ReactNode } from 'react'

export type Perfil = 'funcionario' | 'gestor'

interface LayoutProps {
  perfil: Perfil
  onPerfilChange: (p: Perfil) => void
  nav: { id: string; label: string }[]
  activeNav: string
  onNav: (id: string) => void
  children: ReactNode
}

export default function Layout({ perfil, onPerfilChange, nav, activeNav, onNav, children }: LayoutProps) {
  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-left">
          <h1>Auto Brain</h1>
          <span className="badge">Baixa fidelidade</span>
        </div>
        <div className="perfil-switch">
          <button className={perfil === 'funcionario' ? 'active' : ''} onClick={() => onPerfilChange('funcionario')}>
            Funcionário
          </button>
          <button className={perfil === 'gestor' ? 'active' : ''} onClick={() => onPerfilChange('gestor')}>
            Gestor
          </button>
        </div>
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
