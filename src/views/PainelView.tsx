import { useState } from 'react'
import { funcionarios } from '../data/mock'

interface Props {
  onOpenDetalhe: (id: string) => void
}

export default function PainelView({ onOpenDetalhe }: Props) {
  const [cargo, setCargo] = useState('')
  const [status, setStatus] = useState('')

  const filtrados = funcionarios.filter((f) => (!cargo || f.cargo === cargo) && (!status || f.status === status))
  const cargos = [...new Set(funcionarios.map((f) => f.cargo))]

  return (
    <div>
      <h2>Painel do gestor</h2>
      <div className="card filtros-painel">
        <div>
          <label>Cargo</label>
        <select value={cargo} onChange={(e) => setCargo(e.target.value)}>
          <option value="">Todos</option>
          {cargos.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        </div>
        <div>
          <label>Status</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">Todos</option>
            <option value="em-andamento">Em andamento</option>
            <option value="concluido">Concluído</option>
            <option value="atrasado">Atrasado</option>
          </select>
        </div>
      </div>
      {filtrados.map((f) => (
        <div className="card" key={f.id}>
          <h3>{f.nome} <span className={`status ${f.status}`}>{f.status}</span></h3>
          <p>{f.cargo} · {f.progresso}%</p>
          <div className="progress-bar"><div style={{ width: `${f.progresso}%` }} /></div>
          <button className="btn" onClick={() => onOpenDetalhe(f.id)}>Ver detalhe</button>
        </div>
      ))}
      {filtrados.length === 0 && <p>Nenhum funcionário encontrado.</p>}
    </div>
  )
}
