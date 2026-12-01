interface Props {
  atividadeId: string
  onRevisar: (atividadeId: string) => void
}

export default function RespostaIncorreta({ atividadeId, onRevisar }: Props) {
  return (
    <div className="card resposta-incorreta">
      <h3>Resposta incorreta</h3>
      <p>Revise o conteúdo do módulo para responder corretamente à atividade.</p>
      <button className="btn" onClick={() => onRevisar(atividadeId)}>Revisar</button>
    </div>
  )
}
