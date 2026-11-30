import { canais } from '../data/mock'

interface Props {
  onBack: () => void
}

export default function CanaisInstitucionaisView({ onBack }: Props) {
  return (
    <div>
      <button className="btn secondary" onClick={onBack}>← Voltar</button>
      <h2>Canais institucionais</h2>
      {canais.map((c) => (
        <div className="card" key={c.id}>
          <h3>{c.nome}</h3>
          <p>{c.descricao}</p>
          <p><strong>Contato:</strong> {c.contato}</p>
        </div>
      ))}
    </div>
  )
}
