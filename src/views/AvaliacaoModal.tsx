import { useState } from 'react'
import Formulario from '../components/Formulario'

interface Props {
  moduloTitulo: string
  onClose: () => void
  onConcluir: () => void
  onPassoAnterior?: () => void
  onPassoProximo?: () => void
}

const PERGUNTAS = ['Clareza', 'Relevância', 'Acessibilidade', 'Representatividade']

export default function AvaliacaoModal({ moduloTitulo, onClose, onConcluir, onPassoAnterior, onPassoProximo }: Props) {
  const [notas, setNotas] = useState<Record<string, number>>({})
  const [comentario, setComentario] = useState('')
  const [enviado, setEnviado] = useState(false)

  if (enviado) {
    return (
      <div className="modal-overlay">
        <div className="modal">
          <h3>✓ Avaliação enviada</h3>
          <p>Obrigado pelo feedback sobre "{moduloTitulo}". (mockado)</p>
          <button className="btn" onClick={onClose}>Fechar</button>
        </div>
      </div>
    )
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Avaliar: {moduloTitulo}</h3>
        <Formulario onSubmit={() => { setEnviado(true); onConcluir() }}>
        {PERGUNTAS.map((p) => (
          <div key={p}>
            <label>{p}</label>
            <select value={notas[p] ?? ''} onChange={(e) => setNotas({ ...notas, [p]: Number(e.target.value) })}>
              <option value="">Selecione...</option>
              {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
        ))}
        <label>Comentário (opcional)</label>
        <textarea value={comentario} onChange={(e) => setComentario(e.target.value)} rows={3} />
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <button className="btn" disabled={PERGUNTAS.some((p) => notas[p] === undefined)} type="submit">Enviar avaliação</button>
          <button className="btn secondary" type="button" onClick={onClose}>Dispensar</button>
        </div>
        </Formulario>
        <div className="passo-footer">
          {onPassoAnterior && <button className="btn secondary" onClick={onPassoAnterior}>← Passo anterior</button>}
          {onPassoProximo && <button className="btn proximo" onClick={onPassoProximo}>Próximo passo →</button>}
        </div>
      </div>
    </div>
  )
}
