import { useState } from 'react'
import { trilhas } from '../data/mock'
import { modulosTrilha, isModuloConcluido, percentualTrilha, type PassosConcluidos } from '../state/passos'

interface Props {
  trilhaId: string
  passosConcluidos: PassosConcluidos
  onBack: () => void
  onOpenModulo: (id: string) => void
}

type Tab = 'todos' | 'concluidos' | 'pendentes'

export default function TrilhaDetalheView({ trilhaId, passosConcluidos, onBack, onOpenModulo }: Props) {
  const trilha = trilhas.find((t) => t.id === trilhaId)
  const [tab, setTab] = useState<Tab>('todos')
  if (!trilha) return <div><p>Trilha não encontrada.</p><button className="btn secondary" onClick={onBack}>Voltar</button></div>

  const modulos = modulosTrilha(trilhaId)
  const concluidos = modulos.filter((m) => isModuloConcluido(passosConcluidos, m.id))
  const pendentes = modulos.filter((m) => !isModuloConcluido(passosConcluidos, m.id))
  const pct = percentualTrilha(passosConcluidos, trilhaId)

  const lista = tab === 'todos' ? modulos : tab === 'concluidos' ? concluidos : pendentes

  return (
    <div>
      <button className="btn secondary" onClick={onBack}>← Voltar</button>
      <h2>{trilha.nome}</h2>
      <div className="card">
        <p><strong>Prazo:</strong> {trilha.prazo}</p>
        <p><strong>Progresso:</strong> {pct}%</p>
        <div className="progress-bar"><div style={{ width: `${pct}%` }} /></div>
        <p><strong>Módulos concluídos:</strong> {concluidos.length}/{modulos.length}</p>
      </div>
      <div className="filtros-painel" style={{ marginBottom: 12 }}>
        <button className={`btn ${tab === 'todos' ? '' : 'secondary'}`} onClick={() => setTab('todos')}>Todos</button>
        <button className={`btn ${tab === 'concluidos' ? '' : 'secondary'}`} onClick={() => setTab('concluidos')}>Concluídos</button>
        <button className={`btn ${tab === 'pendentes' ? '' : 'secondary'}`} onClick={() => setTab('pendentes')}>Pendentes</button>
      </div>
      {lista.map((m) => (
        <div className="card" key={m.id}>
          <h3>{m.titulo}</h3>
          <p>{m.objetivos.join(' · ')}</p>
          <button className="btn" onClick={() => onOpenModulo(m.id)}>Abrir módulo</button>
        </div>
      ))}
    </div>
  )
}
