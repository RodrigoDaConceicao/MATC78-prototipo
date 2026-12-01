import { modulos } from '../data/mock'

interface Props {
  atividadeId: string
  onBack: () => void
  onNovaTentativa: (atividadeId: string) => void
}

export default function RevisaoView({ atividadeId, onBack, onNovaTentativa }: Props) {
  const atividade = modulos.flatMap((m) => m.atividades).find((a) => a.id === atividadeId)
  if (!atividade) return <div><p>Atividade não encontrada.</p><button className="btn secondary" onClick={onBack}>Voltar</button></div>

  return (
    <div>
      <button className="btn secondary" onClick={onBack}>← Voltar</button>
      <h2>Revisão: {atividade.titulo}</h2>
      <div className="card">
        <h3>Conceitos a revisar</h3>
        <ul>
          <li>Respeito às diferenças e inclusão</li>
          <li>Atitudes coerentes com os valores da empresa</li>
        </ul>
      </div>
      <div className="card">
        <h3>Materiais de revisão</h3>
        <p>Módulo de Diversidade e inclusão — seção de preconceitos e discriminação</p>
      </div>
      <button className="btn" onClick={() => onNovaTentativa(atividade.id)}>Agora eu saquei</button>
    </div>
  )
}
