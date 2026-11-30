import { useState } from 'react'
import { modulos } from '../data/mock'

interface Props {
  atividadeId: string
  onBack: () => void
  onRevisar: (atividadeId: string) => void
}

export default function AtividadeView({ atividadeId, onBack, onRevisar }: Props) {
  const atividade = modulos.flatMap((m) => m.atividades).find((a) => a.id === atividadeId)
  const [selecionada, setSelecionada] = useState<number | null>(null)
  const [confirmada, setConfirmada] = useState(false)

  if (!atividade) return <div><p>Atividade não encontrada.</p><button className="btn secondary" onClick={onBack}>Voltar</button></div>

  const correta = selecionada === atividade.respostaCorreta

  return (
    <div>
      <button className="btn secondary" onClick={onBack}>← Voltar</button>
      <h2>{atividade.titulo}</h2>
      <p><span className="status pendente">{atividade.tipo}</span></p>
      <div className="card">
        <h3>Enunciado</h3>
        <p>{atividade.enunciado}</p>
      </div>
      <div className="card">
        <h3>Alternativas</h3>
        {atividade.alternativas.map((alt, i) => (
          <label key={i} style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 400 }}>
            <input type="radio" name="alternativa" checked={selecionada === i} onChange={() => setSelecionada(i)} disabled={confirmada} />
            {alt}
          </label>
        ))}
        {!confirmada && (
          <button className="btn" disabled={selecionada === null} onClick={() => setConfirmada(true)}>Confirmar resposta</button>
        )}
      </div>
      {confirmada && (
        <div className="card">
          <h3>{correta ? '✓ Correto' : '✗ Incorreto'}</h3>
          <p>{atividade.feedback}</p>
          {!correta && <button className="btn secondary" onClick={() => { setConfirmada(false); setSelecionada(null) }}>Tentar novamente</button>}
          {!correta && <button className="btn" onClick={() => onRevisar(atividade.id)}>Revisar conceitos</button>}
        </div>
      )}
    </div>
  )
}
