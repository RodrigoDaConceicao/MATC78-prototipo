import { useState } from 'react'
import { modulos } from '../data/mock'
import AlternativasResposta from '../components/AlternativasResposta'
import RespostaIncorreta from '../components/RespostaIncorreta'

interface Props {
  atividadeId: string
  onBack: () => void
  onRevisar: (atividadeId: string) => void
  onConcluir: (correta: boolean) => void
  onPassoAnterior?: () => void
  onPassoProximo?: () => void
}

export default function AtividadeView({ atividadeId, onBack, onRevisar, onConcluir, onPassoAnterior, onPassoProximo }: Props) {
  const atividade = modulos.flatMap((m) => m.atividades).find((a) => a.id === atividadeId)
  const [selecionada, setSelecionada] = useState<number | null>(null)
  const [confirmada, setConfirmada] = useState(false)

  if (!atividade) return <div><p>Atividade não encontrada.</p><button className="btn secondary" onClick={onBack}>Voltar</button></div>

  const correta = selecionada === atividade.respostaCorreta

  const confirmar = () => {
    setConfirmada(true)
    onConcluir(correta)
  }

  return (
    <div className="passo-view">
      <button className="btn secondary" onClick={onBack}>← Voltar</button>
      <h2>{atividade.titulo}</h2>
      <p>{atividade.tipo}</p>
      <div className="card">
        <h3>Enunciado</h3>
        <p>{atividade.enunciado}</p>
      </div>
      <div className="card">
        <h3>Alternativas</h3>
        <AlternativasResposta alternativas={atividade.alternativas} selecionada={selecionada} onSelecionar={setSelecionada} confirmada={confirmada} correta={correta} />
        {!confirmada && (
          <button className="btn" disabled={selecionada === null} onClick={confirmar}>Confirmar resposta</button>
        )}
      </div>
      {confirmada && correta && (
        <div className="card">
          <h3>✓ Correto</h3>
          <p>{atividade.feedback}</p>
        </div>
      )}
      {confirmada && !correta && (
        <RespostaIncorreta atividadeId={atividade.id} onRevisar={onRevisar} />
      )}
      <div className="passo-footer">
        {onPassoAnterior && <button className="btn secondary" onClick={onPassoAnterior}>← Passo anterior</button>}
        {onPassoProximo && <button className="btn proximo" onClick={onPassoProximo}>Próximo passo →</button>}
      </div>
    </div>
  )
}
