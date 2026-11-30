import { useState } from 'react'
import { modulos } from '../data/mock'

interface Props {
  moduloId: string
  onBack: () => void
  onOpenAtividade: (id: string) => void
  onAvaliar: (titulo: string) => void
  onOpenVideo: (videoId: string) => void
}

export default function ModuloView({ moduloId, onBack, onOpenAtividade, onAvaliar, onOpenVideo }: Props) {
  const modulo = modulos.find((m) => m.id === moduloId)
  const finalizado = !!modulo && modulo.atividades.length > 0 && modulo.atividades.every((a) => a.status === 'concluida')
  const [expanded, setExpanded] = useState<string | null>(null)
  if (!modulo) return <div><p>Módulo não encontrado.</p><button className="btn secondary" onClick={onBack}>Voltar</button></div>

  const barState = (i: number): 'cinza' | 'metade' | 'total' => {
    const top = modulo.atividades[i]
    const bottom = modulo.atividades[i + 1]
    if (!bottom) return 'cinza'
    if (top.status === 'pendente') return 'cinza'
    if (top.status === 'concluida' && bottom.status === 'concluida') return 'total'
    return 'metade'
  }

  return (
    <div>
      <button className="btn secondary" onClick={onBack}>← Voltar</button>
      <h2>{modulo.titulo} <span className={`status ${modulo.status}`}>{modulo.status}</span></h2>
      <div className="card">
        <h3>Objetivos</h3>
        <ul>{modulo.objetivos.map((o) => <li key={o}>{o}</li>)}</ul>
        <h3>Critérios de conclusão</h3>
        <ul>{modulo.criterios.map((c) => <li key={c}>{c}</li>)}</ul>
      </div>
      <button className="btn" onClick={() => onOpenVideo('v1')}>Assistir vídeo</button>
      <h3>Atividades</h3>
      {modulo.atividades.length === 0 && <p>Nenhuma atividade disponível.</p>}
      <div className="atividades-lista">
        {modulo.atividades.map((a, i) => {
          const isOpen = expanded === a.id
          return (
            <div className="atividade-row" key={a.id}>
              <div className="atividade-left">
                <div className="atividade-circle">{i + 1}</div>
                {i < modulo.atividades.length - 1 && <div className={`atividade-bar ${barState(i)}`} />}
              </div>
              <div className={`atividade-card ${isOpen ? 'open' : ''}`} onClick={() => setExpanded(isOpen ? null : a.id)}>
                <div className="atividade-header">
                  <h3>{a.titulo} <span className={`status ${a.status}`}>{a.status}</span></h3>
                  <span className="atividade-chevron">{isOpen ? '▲' : '▼'}</span>
                </div>
                {isOpen && (
                  <div className="atividade-body">
                    <p>Tipo: {a.tipo}</p>
                    <p>{a.enunciado}</p>
                    <button className="btn" onClick={(e) => { e.stopPropagation(); onOpenAtividade(a.id) }}>Abrir atividade</button>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
      {finalizado && <button className="btn secondary" onClick={() => onAvaliar(modulo.titulo)}>Avaliar módulo</button>}
    </div>
  )
}
