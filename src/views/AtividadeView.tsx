import { useState } from 'react'
import { modulos } from '../data/mock'
import AlternativasResposta from '../components/AlternativasResposta'

interface Props {
  atividadeId: string
  onBack: () => void
  onRevisar: (atividadeId: string) => void
  onPassoAnterior?: () => void
  onPassoProximo?: () => void
}

export default function AtividadeView({ atividadeId, onBack, onRevisar, onPassoAnterior, onPassoProximo }: Props) {
  const atividade = modulos.flatMap((m) => m.atividades).find((a) => a.id === atividadeId)
  const [selecionada, setSelecionada] = useState<number | null>(null)
  const [confirmada, setConfirmada] = useState(false)

  if (!atividade) return <div><p>Atividade não encontrada.</p><button className="btn secondary" onClick={onBack}>Voltar</button></div>

  const correta = selecionada === atividade.respostaCorreta

  return (
    <div className="passo-view">
      <button className="btn secondary" onClick={onBack}>← Voltar</button>
      <h2>{atividade.titulo}</h2>
      <p><span className="status pendente">{atividade.tipo}</span></p>
      <div className="card">
        <h3>Enunciado</h3>
        <p>{atividade.enunciado}</p>
      </div>
      <div className="card">
        <h3>Alternativas</h3>
        <AlternativasResposta alternativas={atividade.alternativas} selecionada={selecionada} onSelecionar={setSelecionada} confirmada={confirmada} correta={correta} />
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
      <div className="passo-footer">
        {onPassoAnterior && <button className="btn secondary" onClick={onPassoAnterior}>← Passo anterior</button>}
        {onPassoProximo && <button className="btn proximo" onClick={onPassoProximo}>Próximo passo →</button>}
      </div>
    </div>
  )
}
