import { useState } from 'react'
import { modulos } from '../data/mock'
import { getSteps, isStepConcluido, percentualModulo, type PassosConcluidos } from '../state/passos'

interface Props {
  moduloId: string
  passosConcluidos: PassosConcluidos
  onBack: () => void
  onOpenAtividade: (id: string) => void
  onAvaliar: (titulo: string) => void
  onOpenVideo: (videoId: string, mode: 'video' | 'questionario') => void
}

export default function ModuloView({ moduloId, passosConcluidos, onBack, onOpenAtividade, onAvaliar, onOpenVideo }: Props) {
  const modulo = modulos.find((m) => m.id === moduloId)
  const [expanded, setExpanded] = useState<string | null>(null)
  if (!modulo) return <div><p>Módulo não encontrado.</p><button className="btn secondary" onClick={onBack}>Voltar</button></div>

  const steps = getSteps(moduloId).map((s) => ({
    ...s,
    status: isStepConcluido(passosConcluidos, moduloId, s.id) ? 'concluida' as const : 'pendente' as const,
  }))

  const barState = (i: number): 'cinza' | 'metade' | 'total' => {
    const top = steps[i]
    const bottom = steps[i + 1]
    if (!bottom) return 'cinza'
    if (top.status === 'pendente') return 'cinza'
    if (top.status === 'concluida' && bottom.status === 'concluida') return 'total'
    return 'metade'
  }

  const pct = percentualModulo(passosConcluidos, moduloId)

  return (
    <div>
      <button className="btn secondary" onClick={onBack}>← Voltar</button>
      <h2>{modulo.titulo}</h2>
      <div className="card">
        <p><strong>Progresso:</strong> {pct}%</p>
        <div className="progress-bar"><div style={{ width: `${pct}%` }} /></div>
      </div>
      <div className="card">
        <h3>Objetivos</h3>
        <ul>{modulo.objetivos.map((o) => <li key={o}>{o}</li>)}</ul>
        <h3>Critérios de conclusão</h3>
        <ul>{modulo.criterios.map((c) => <li key={c}>{c}</li>)}</ul>
      </div>
      <h3>Passos</h3>
      <div className="atividades-lista">
        {steps.map((s, i) => {
          const isOpen = expanded === s.id
          const anteriorConcluido = i === 0 || steps[i - 1].status === 'concluida'
          const indisponivel = !anteriorConcluido
          const circleClass = s.status === 'concluida' ? 'concluida' : indisponivel ? 'indisponivel' : 'pendente'
          const atividade = s.kind === 'atividade' ? modulo.atividades.find((a) => a.id === s.id) : null
          return (
            <div className="atividade-row" key={s.id}>
              <div className="atividade-left">
                <div className={`atividade-circle ${circleClass}`}>{i + 1}</div>
                {i < steps.length - 1 && <div className={`atividade-bar ${barState(i)}`} />}
              </div>
              <div className={`atividade-card ${isOpen ? 'open' : ''}`} onClick={() => setExpanded(isOpen ? null : s.id)}>
                <div className="atividade-header">
                  <h3>{s.titulo}</h3>
                  <span className="atividade-chevron">{isOpen ? '▲' : '▼'}</span>
                </div>
                {isOpen && (
                  <div className="atividade-body">
                    {s.kind === 'atividade' && atividade && (
                      <>
                        <p>Tipo: {atividade.tipo}</p>
                        <p>{atividade.enunciado}</p>
                        <button className="btn" onClick={(e) => { e.stopPropagation(); onOpenAtividade(s.id) }}>Abrir atividade</button>
                      </>
                    )}
                    {s.kind === 'video' && (
                      <button className="btn" onClick={(e) => { e.stopPropagation(); onOpenVideo('v1', 'video') }}>Assistir vídeo</button>
                    )}
                    {s.kind === 'questionario' && (
                      <button className="btn" onClick={(e) => { e.stopPropagation(); onOpenVideo('v1', 'questionario') }}>Responder questionário</button>
                    )}
                    {s.kind === 'avaliacao' && (
                      <button className="btn" onClick={(e) => { e.stopPropagation(); onAvaliar(modulo.titulo) }}>Avaliar módulo</button>
                    )}
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
