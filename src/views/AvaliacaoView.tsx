import { useState } from 'react'
import Formulario from '../components/Formulario'

interface Props {
  moduloTitulo: string
  onBack: () => void
  onConcluir: () => void
  onPassoAnterior?: () => void
  onPassoProximo?: () => void
}

const PERGUNTAS = ['Clareza', 'Relevância', 'Acessibilidade', 'Representatividade']

export default function AvaliacaoView({ moduloTitulo, onBack, onConcluir, onPassoAnterior, onPassoProximo }: Props) {
  const [notas, setNotas] = useState<Record<string, number>>({})
  const [comentario, setComentario] = useState('')
  const [enviado, setEnviado] = useState(false)

  if (enviado) {
    return (
      <div className="passo-view">
        <button className="btn secondary" onClick={onBack}>← Voltar</button>
        <h2>✓ Avaliação enviada</h2>
        <div className="card">
          <p>Obrigado pelo feedback sobre "{moduloTitulo}". (mockado)</p>
        </div>
        <div className="passo-footer">
          {onPassoAnterior && <button className="btn secondary" onClick={onPassoAnterior}>← Passo anterior</button>}
          {onPassoProximo && <button className="btn proximo" onClick={onPassoProximo}>Próximo passo →</button>}
        </div>
      </div>
    )
  }

  return (
    <div className="passo-view">
      <button className="btn secondary" onClick={onBack}>← Voltar</button>
      <h2>Avaliar: {moduloTitulo}</h2>
      <div className="card">
        <Formulario onSubmit={() => { setEnviado(true); onConcluir() }}>
          {PERGUNTAS.map((p) => (
            <div key={p}>
              <label>{p}</label>
              <div className="escala-numeros">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={`escala-numero ${notas[p] === n ? 'selecionado' : ''}`}
                    onClick={() => setNotas({ ...notas, [p]: n })}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <label>Comentário (opcional)</label>
          <textarea value={comentario} onChange={(e) => setComentario(e.target.value)} rows={3} />
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <button className="btn" disabled={PERGUNTAS.some((p) => notas[p] === undefined)} type="submit">Enviar avaliação</button>
            <button className="btn secondary" type="button" onClick={onBack}>Dispensar</button>
          </div>
        </Formulario>
      </div>
      <div className="passo-footer">
        {onPassoAnterior && <button className="btn secondary" onClick={onPassoAnterior}>← Passo anterior</button>}
        {onPassoProximo && <button className="btn proximo" onClick={onPassoProximo}>Próximo passo →</button>}
      </div>
    </div>
  )
}
