import { useState } from 'react'
import { modulos, funcionarios } from '../data/mock'

interface Props {
  onClose: () => void
}

export default function AtribuirTrilhaModal({ onClose }: Props) {
  const [selecionados, setSelecionados] = useState<string[]>([])
  const [prazo, setPrazo] = useState('')
  const [criterios, setCriterios] = useState('')
  const [destinatarios, setDestinatarios] = useState<string[]>([])
  const [atribuida, setAtribuida] = useState(false)

  const toggle = (id: string, list: string[], set: (v: string[]) => void) => {
    set(list.includes(id) ? list.filter((x) => x !== id) : [...list, id])
  }

  const podeAtribuir = selecionados.length > 0 && prazo && criterios.trim() && destinatarios.length > 0

  if (atribuida) {
    return (
      <div className="modal-overlay">
        <div className="modal">
          <h3>✓ Trilha atribuída</h3>
          <p>Trilha atribuída a {destinatarios.length} destinatário(s) (mockado).</p>
          <button className="btn" onClick={onClose}>Fechar</button>
        </div>
      </div>
    )
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Atribuir trilha</h3>
        <label>Módulos</label>
        {modulos.filter((m) => m.status === 'publicado').map((m) => (
          <label key={m.id} style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 400 }}>
            <input type="checkbox" checked={selecionados.includes(m.id)} onChange={() => toggle(m.id, selecionados, setSelecionados)} />
            {m.titulo}
          </label>
        ))}
        <label>Prazo</label>
        <input type="date" value={prazo} onChange={(e) => setPrazo(e.target.value)} />
        <label>Critérios de aprovação</label>
        <textarea value={criterios} onChange={(e) => setCriterios(e.target.value)} rows={2} />
        <label>Destinatários</label>
        {funcionarios.map((f) => (
          <label key={f.id} style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 400 }}>
            <input type="checkbox" checked={destinatarios.includes(f.id)} onChange={() => toggle(f.id, destinatarios, setDestinatarios)} />
            {f.nome} ({f.cargo})
          </label>
        ))}
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <button className="btn" disabled={!podeAtribuir} onClick={() => setAtribuida(true)}>Atribuir</button>
          <button className="btn secondary" onClick={onClose}>Cancelar</button>
        </div>
      </div>
    </div>
  )
}
