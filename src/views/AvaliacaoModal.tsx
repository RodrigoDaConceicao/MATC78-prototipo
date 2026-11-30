import { useState } from 'react'

interface Props {
  moduloTitulo: string
  onClose: () => void
  onPassoAnterior?: () => void
  onPassoProximo?: () => void
}

const PERGUNTAS = ['Clareza', 'Relevância', 'Acessibilidade', 'Representatividade']

export default function AvaliacaoModal({ moduloTitulo, onClose, onPassoAnterior, onPassoProximo }: Props) {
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
          <button className="btn" disabled={PERGUNTAS.some((p) => notas[p] === undefined)} onClick={() => setEnviado(true)}>Enviar avaliação</button>
          <button className="btn secondary" onClick={onClose}>Dispensar</button>
        </div>
        <div className="passo-nav">
          {onPassoAnterior && <button className="btn secondary" onClick={onPassoAnterior}>← Passo anterior</button>}
          {onPassoProximo && <button className="btn" onClick={onPassoProximo}>Próximo passo →</button>}
        </div>
      </div>
    </div>
  )
}
