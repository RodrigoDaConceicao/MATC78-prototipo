import { trilhas, funcionario } from '../data/mock'
import { modulosTrilha, isModuloConcluido, percentualTrilha, trilhaConcluida, type PassosConcluidos } from '../state/passos'

interface Props {
  passosConcluidos: PassosConcluidos
  onOpenTrilha: (trilhaId: string) => void
  onOpenProgresso: () => void
}

export default function TrilhaView({ passosConcluidos, onOpenTrilha, onOpenProgresso }: Props) {
  const lista = trilhas.filter((t) => t.id === funcionario.trilhaId)

  return (
    <div>
      <h2>Trilhas</h2>
      <button className="btn secondary" onClick={onOpenProgresso}>Ver progresso</button>
      {lista.map((t) => {
        const modulos = modulosTrilha(t.id)
        const concluidos = modulos.filter((m) => isModuloConcluido(passosConcluidos, m.id)).length
        const pct = percentualTrilha(passosConcluidos, t.id)
        const concluida = trilhaConcluida(passosConcluidos, t.id)
        return (
          <div className="card" key={t.id} style={{ cursor: 'pointer' }} onClick={() => onOpenTrilha(t.id)}>
            <h3>{t.nome}</h3>
            <p><strong>Prazo:</strong> {t.prazo}</p>
            <p><strong>Progresso:</strong> {pct}%</p>
            <div className="progress-bar"><div style={{ width: `${pct}%` }} /></div>
            <p><strong>Módulos concluídos:</strong> {concluidos}/{modulos.length}</p>
            <p><strong>Status:</strong> {concluida ? 'Concluída' : 'Em andamento'}</p>
          </div>
        )
      })}
    </div>
  )
}
