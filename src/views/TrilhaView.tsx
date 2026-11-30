import { modulos, trilha, funcionario } from '../data/mock'

interface Props {
  onOpenModulo: (id: string) => void
  onOpenProgresso: () => void
}

export default function TrilhaView({ onOpenModulo, onOpenProgresso }: Props) {
  const modulosTrilha = trilha.modulos.map((id) => modulos.find((m) => m.id === id)!).filter(Boolean).filter((m) => m.status !== 'rascunho')
  const concluidos = modulosTrilha.filter((m) => m.status === 'publicado' && m.atividades.every((a) => a.status === 'concluida')).length

  return (
    <div>
      <h2>Trilha: {trilha.nome}</h2>
      <div className="card">
        <p><strong>Funcionário:</strong> {funcionario.nome} ({funcionario.cargo})</p>
        <p><strong>Prazo:</strong> {trilha.prazo}</p>
        <p><strong>Progresso:</strong> {funcionario.progresso}%</p>
        <div className="progress-bar"><div style={{ width: `${funcionario.progresso}%` }} /></div>
        <p><strong>Módulos concluídos:</strong> {concluidos}/{modulosTrilha.length}</p>
        <button className="btn secondary" onClick={onOpenProgresso}>Ver progresso</button>
      </div>
      <h3>Módulos</h3>
      {modulosTrilha.map((m) => (
        <div className="card" key={m.id}>
          <h3>{m.titulo} <span className={`status ${m.status}`}>{m.status}</span></h3>
          <p>{m.objetivos.join(' · ')}</p>
          <button className="btn" onClick={() => onOpenModulo(m.id)}>Abrir módulo</button>
        </div>
      ))}
    </div>
  )
}
