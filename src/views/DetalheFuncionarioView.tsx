import { funcionarios, modulos, trilha } from '../data/mock'

interface Props {
  funcionarioId: string
  onBack: () => void
}

export default function DetalheFuncionarioView({ funcionarioId, onBack }: Props) {
  const f = funcionarios.find((x) => x.id === funcionarioId)
  if (!f) return <div><p>Funcionário não encontrado.</p><button className="btn secondary" onClick={onBack}>Voltar</button></div>

  const modulosTrilha = trilha.modulos.map((id) => modulos.find((m) => m.id === id)!).filter(Boolean)

  return (
    <div>
      <button className="btn secondary" onClick={onBack}>← Voltar</button>
      <h2>{f.nome}</h2>
      <div className="card">
        <p><strong>Cargo:</strong> {f.cargo}</p>
        <p><strong>Status:</strong> <span className={`status ${f.status}`}>{f.status}</span></p>
        <p><strong>Progresso:</strong> {f.progresso}%</p>
        <div className="progress-bar"><div style={{ width: `${f.progresso}%` }} /></div>
      </div>
      <h3>Módulos</h3>
      {modulosTrilha.map((m) => (
        <div className="card" key={m.id}>
          <h3>{m.titulo} <span className={`status ${m.status}`}>{m.status}</span></h3>
          <p>{m.atividades.length} atividade(s)</p>
        </div>
      ))}
      <h3>Atividades com dificuldades recorrentes</h3>
      <div className="card">
        <p>Piada discriminatória (Diversidade e inclusão) — 2 ocorrências</p>
      </div>
    </div>
  )
}
