import { trilha, funcionario } from '../data/mock'
import { modulosTrilha, isModuloConcluido, percentualTrilha, type PassosConcluidos } from '../state/passos'

interface Props {
  passosConcluidos: PassosConcluidos
  onOpenModulo: (id: string) => void
  onOpenProgresso: () => void
}

export default function TrilhaView({ passosConcluidos, onOpenModulo, onOpenProgresso }: Props) {
  const lista = modulosTrilha()
  const concluidos = lista.filter((m) => isModuloConcluido(passosConcluidos, m.id)).length
  const pct = percentualTrilha(passosConcluidos)

  return (
    <div>
      <h2>Trilha: {trilha.nome}</h2>
      <div className="card">
        <p><strong>Funcionário:</strong> {funcionario.nome} ({funcionario.cargo})</p>
        <p><strong>Prazo:</strong> {trilha.prazo}</p>
        <p><strong>Progresso:</strong> {pct}%</p>
        <div className="progress-bar"><div style={{ width: `${pct}%` }} /></div>
        <p><strong>Módulos concluídos:</strong> {concluidos}/{lista.length}</p>
        <button className="btn secondary" onClick={onOpenProgresso}>Ver progresso</button>
      </div>
      <h3>Módulos</h3>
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
