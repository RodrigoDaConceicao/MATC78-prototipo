import { funcionario, trilhas } from '../data/mock'
import { modulosTrilha, isModuloConcluido, isStepConcluido, getSteps, trilhaConcluida, percentualModulo, passosConcluidosModulo, type PassosConcluidos } from '../state/passos'

interface Props {
  passosConcluidos: PassosConcluidos
  respostas: Record<string, { corretas: number; total: number }>
  onOpenModulo: (id: string) => void
}

export default function ProgressoView({ passosConcluidos, respostas, onOpenModulo }: Props) {
  const trilhaId = funcionario.trilhaId
  const trilhasAtribuidas = trilhas.filter((t) => t.id === trilhaId)
  const trilhasConcluidas = trilhasAtribuidas.filter((t) => trilhaConcluida(passosConcluidos, t.id)).length

  const modulos = modulosTrilha(trilhaId)
  const modulosConcluidos = modulos.filter((m) => isModuloConcluido(passosConcluidos, m.id))

  const atividades = modulos.flatMap((m) => m.atividades.map((a) => ({ ...a, moduloId: m.id })))
  const atividadesConcluidas = atividades.filter((a) => isStepConcluido(passosConcluidos, a.moduloId, a.id))
  const totalCorretas = atividades.reduce((acc, a) => acc + (respostas[a.id]?.corretas ?? 0), 0)
  const totalRespostas = atividades.reduce((acc, a) => acc + (respostas[a.id]?.total ?? 0), 0)
  const acerto = totalRespostas > 0 ? Math.round((totalCorretas / totalRespostas) * 100) : 0

  const questionarios = modulos.filter((m) => isStepConcluido(passosConcluidos, m.id, 'questionario')).length

  const todosSteps = modulos.flatMap((m) => getSteps(m.id).map((s) => ({ moduloId: m.id, stepId: s.id })))
  const stepsConcluidos = todosSteps.filter((s) => isStepConcluido(passosConcluidos, s.moduloId, s.stepId)).length
  const progressoGeral = todosSteps.length > 0 ? Math.round((stepsConcluidos / todosSteps.length) * 100) : 0

  return (
    <div>
      <h2>Progresso</h2>
      <div className="card">
        <h3>Progresso geral</h3>
        <p><strong>{progressoGeral}%</strong> de todos os passos concluídos</p>
        <div className="progress-bar"><div style={{ width: `${progressoGeral}%` }} /></div>
      </div>
      <div className="card">
        <h3>Estatísticas</h3>
        <p><strong>Trilhas concluídas:</strong> {trilhasConcluidas}/{trilhasAtribuidas.length}</p>
        <p><strong>Módulos concluídos:</strong> {modulosConcluidos.length}/{modulos.length}</p>
        <p><strong>Atividades concluídas:</strong> {atividadesConcluidas.length}/{atividades.length}</p>
        <p><strong>Porcentagem de acerto:</strong> {acerto}%</p>
        <p><strong>Questionários concluídos:</strong> {questionarios}/{modulos.length}</p>
      </div>
      <h3>Módulos</h3>
      {modulos.map((m) => {
        const { concluidos: passosFeitos, total: passosTotal } = passosConcluidosModulo(passosConcluidos, m.id)
        const pctModulo = percentualModulo(passosConcluidos, m.id)
        return (
          <div className="card" key={m.id}>
            <h3>{m.titulo}</h3>
            <p><strong>Passos:</strong> {passosFeitos}/{passosTotal}</p>
            <div className="progress-bar"><div style={{ width: `${pctModulo}%` }} /></div>
            <button className="btn" onClick={() => onOpenModulo(m.id)}>Abrir módulo</button>
          </div>
        )
      })}
    </div>
  )
}
