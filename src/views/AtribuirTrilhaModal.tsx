import { useState } from 'react'
import Formulario from '../components/Formulario'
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
        <Formulario onSubmit={() => setAtribuida(true)}>
        <label>Módulos</label>
        {modulos.filter((m) => m.status === 'publicado').map((m) => (
          <label key={m.id} className="checkbox-row">
            {m.titulo}
            <input type="checkbox" checked={selecionados.includes(m.id)} onChange={() => toggle(m.id, selecionados, setSelecionados)} />
          </label>
        ))}
        <label>Prazo</label>
        <input type="date" value={prazo} onChange={(e) => setPrazo(e.target.value)} />
        <label>Critérios de aprovação</label>
        <textarea value={criterios} onChange={(e) => setCriterios(e.target.value)} rows={2} />
        <label>Destinatários</label>
        {funcionarios.map((f) => (
          <label key={f.id} className="checkbox-row">
            {f.nome} ({f.cargo})
            <input type="checkbox" checked={destinatarios.includes(f.id)} onChange={() => toggle(f.id, destinatarios, setDestinatarios)} />
          </label>
        ))}
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <button className="btn" disabled={!podeAtribuir} type="submit">Atribuir</button>
          <button className="btn secondary" type="button" onClick={onClose}>Cancelar</button>
        </div>
        </Formulario>
      </div>
    </div>
  )
}
