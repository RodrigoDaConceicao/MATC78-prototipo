
import { funcionario } from '../data/mock'
import { modulosTrilha, isModuloConcluido, percentualTrilha, type PassosConcluidos } from '../state/passos'

interface Props {
  passosConcluidos: PassosConcluidos
  onOpenModulo: (id: string) => void
}

export default function ProgressoView({ passosConcluidos, onOpenModulo }: Props) {
  const lista = modulosTrilha(funcionario.trilhaId)
  const concluidos = lista.filter((m) => isModuloConcluido(passosConcluidos, m.id))
  const emAndamento = lista.filter((m) => !concluidos.includes(m) && m.atividades.some((a) => a.status === 'em-andamento'))
  const pendentes = lista.filter((m) => !concluidos.includes(m) && !emAndamento.includes(m))
  const pct = percentualTrilha(passosConcluidos, funcionario.trilhaId)

  return (
    <div>
      <h2>Progresso</h2>
      <div className="card">
        <p><strong>Percentual:</strong> {pct}%</p>
        <div className="progress-bar"><div style={{ width: `${pct}%` }} /></div>
        <p><strong>Módulos concluídos:</strong> {concluidos.length}/{lista.length}</p>
      </div>
      <h3>Concluídos</h3>
      {concluidos.map((m) => <div className="card" key={m.id}><h3>{m.titulo}</h3></div>)}
      <h3>Em andamento</h3>
      {emAndamento.map((m) => (
        <div className="card" key={m.id}>
          <h3>{m.titulo}</h3>
          <button className="btn" onClick={() => onOpenModulo(m.id)}>Abrir módulo</button>
        </div>
      ))}
      <h3>Pendentes</h3>
      {pendentes.map((m) => (
        <div className="card" key={m.id}>
          <h3>{m.titulo}</h3>
          <button className="btn secondary" onClick={() => onOpenModulo(m.id)}>Abrir módulo</button>
        </div>
      ))}
    </div>
  )
}
