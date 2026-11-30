import { modulos, trilha, funcionario } from '../data/mock'

interface Props {
  onOpenModulo: (id: string) => void
}

export default function ProgressoView({ onOpenModulo }: Props) {
  const modulosTrilha = trilha.modulos.map((id) => modulos.find((m) => m.id === id)!).filter(Boolean).filter((m) => m.status !== 'rascunho')
  const concluidos = modulosTrilha.filter((m) => m.status === 'publicado' && m.atividades.every((a) => a.status === 'concluida'))
  const emAndamento = modulosTrilha.filter((m) => !concluidos.includes(m) && m.atividades.some((a) => a.status === 'em-andamento'))
  const pendentes = modulosTrilha.filter((m) => !concluidos.includes(m) && !emAndamento.includes(m))

  return (
    <div>
      <h2>Progresso</h2>
      <div className="card">
        <p><strong>Percentual:</strong> {funcionario.progresso}%</p>
        <div className="progress-bar"><div style={{ width: `${funcionario.progresso}%` }} /></div>
        <p><strong>Módulos concluídos:</strong> {concluidos.length}/{modulosTrilha.length}</p>
      </div>
      <h3>Concluídos</h3>
      {concluidos.map((m) => <div className="card" key={m.id}><h3>{m.titulo} <span className="status concluida">concluído</span></h3></div>)}
      <h3>Em andamento</h3>
      {emAndamento.map((m) => (
        <div className="card" key={m.id}>
          <h3>{m.titulo} <span className="status em-andamento">em andamento</span></h3>
          <button className="btn" onClick={() => onOpenModulo(m.id)}>Abrir módulo</button>
        </div>
      ))}
      <h3>Pendentes</h3>
      {pendentes.map((m) => (
        <div className="card" key={m.id}>
          <h3>{m.titulo} <span className="status pendente">pendente</span></h3>
          <button className="btn secondary" onClick={() => onOpenModulo(m.id)}>Abrir módulo</button>
        </div>
      ))}
    </div>
  )
}
