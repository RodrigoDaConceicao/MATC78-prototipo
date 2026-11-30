import { useState } from 'react'
import type { Usuario } from '../data/mock'

interface Props {
  usuario: Usuario
  onSair: () => void
}

export default function NavBar({ usuario, onSair }: Props) {
  const [aberto, setAberto] = useState(false)

  return (
    <div className="nav-bar">
      <button className="nav-bar-user" onClick={() => setAberto(!aberto)}>
        <span className="avatar">{usuario.iniciais}</span>
        <span>{usuario.nome}</span>
      </button>
      {aberto && (
        <div className="nav-bar-dropdown">
          <button onClick={() => { setAberto(false); onSair() }}>Sair</button>
        </div>
      )}
    </div>
  )
}
