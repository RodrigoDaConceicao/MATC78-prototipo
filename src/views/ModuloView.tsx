import { useState } from 'react'
import { modulos } from '../data/mock'

interface Props {
  moduloId: string
  onBack: () => void
  onOpenAtividade: (id: string) => void
  onAvaliar: (titulo: string) => void
  onOpenVideo: (videoId: string) => void
}

type Step =
  | { kind: 'atividade'; id: string; titulo: string; status: 'pendente' | 'em-andamento' | 'concluida'; tipo: string; enunciado: string }
  | { kind: 'conteudo'; id: string; titulo: string; status: 'pendente' | 'concluida' }
  | { kind: 'avaliacao'; id: string; titulo: string; status: 'pendente' | 'concluida' }

export default function ModuloView({ moduloId, onBack, onOpenAtividade, onAvaliar, onOpenVideo }: Props) {
  const modulo = modulos.find((m) => m.id === moduloId)
  const [expanded, setExpanded] = useState<string | null>(null)
  const [videoVisto, setVideoVisto] = useState(false)
  const [avaliacaoEnviada, setAvaliacaoEnviada] = useState(false)
  if (!modulo) return <div><p>Módulo não encontrado.</p><button className="btn secondary" onClick={onBack}>Voltar</button></div>

  const steps: Step[] = [
    ...modulo.atividades.map((a) => ({ kind: 'atividade' as const, id: a.id, titulo: a.titulo, status: a.status, tipo: a.tipo, enunciado: a.enunciado })),
    { kind: 'conteudo', id: 'video', titulo: 'Vídeo', status: videoVisto ? 'concluida' : 'pendente' },
    { kind: 'avaliacao', id: 'avaliacao', titulo: 'Avaliar módulo', status: avaliacaoEnviada ? 'concluida' : 'pendente' },
  ]

  const barState = (i: number): 'cinza' | 'metade' | 'total' => {
    const top = steps[i]
    const bottom = steps[i + 1]
    if (!bottom) return 'cinza'
    if (top.status === 'pendente') return 'cinza'
    if (top.status === 'concluida' && bottom.status === 'concluida') return 'total'
    return 'metade'
  }

  return (
    <div>
      <button className="btn secondary" onClick={onBack}>← Voltar</button>
      <h2>{modulo.titulo}</h2>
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
                    {s.kind === 'atividade' && (
                      <>
                        <p>Tipo: {s.tipo}</p>
                        <p>{s.enunciado}</p>
                        <button className="btn" onClick={(e) => { e.stopPropagation(); onOpenAtividade(s.id) }}>Abrir atividade</button>
                      </>
                    )}
                    {s.kind === 'conteudo' && (
                      <button className="btn" onClick={(e) => { e.stopPropagation(); setVideoVisto(true); onOpenVideo('v1') }}>Assistir vídeo</button>
                    )}
                    {s.kind === 'avaliacao' && (
                      <button className="btn" onClick={(e) => { e.stopPropagation(); setAvaliacaoEnviada(true); onAvaliar(modulo.titulo) }}>Avaliar módulo</button>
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
