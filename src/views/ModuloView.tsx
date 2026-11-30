import { modulos } from '../data/mock'

interface Props {
  moduloId: string
  onBack: () => void
  onOpenAtividade: (id: string) => void
  onAvaliar: (titulo: string) => void
  onOpenVideo: (videoId: string) => void
}

export default function ModuloView({ moduloId, onBack, onOpenAtividade, onAvaliar, onOpenVideo }: Props) {
  const modulo = modulos.find((m) => m.id === moduloId)
  const finalizado = !!modulo && modulo.atividades.length > 0 && modulo.atividades.every((a) => a.status === 'concluida')
  if (!modulo) return <div><p>Módulo não encontrado.</p><button className="btn secondary" onClick={onBack}>Voltar</button></div>

  return (
    <div>
      <button className="btn secondary" onClick={onBack}>← Voltar</button>
      <h2>{modulo.titulo} <span className={`status ${modulo.status}`}>{modulo.status}</span></h2>
      <div className="card">
        <h3>Objetivos</h3>
        <ul>{modulo.objetivos.map((o) => <li key={o}>{o}</li>)}</ul>
        <h3>Critérios de conclusão</h3>
        <ul>{modulo.criterios.map((c) => <li key={c}>{c}</li>)}</ul>
      </div>
      <button className="btn" onClick={() => onOpenVideo('v1')}>Assistir vídeo</button>
      <h3>Atividades</h3>
      {modulo.atividades.length === 0 && <p>Nenhuma atividade disponível.</p>}
      {modulo.atividades.map((a) => (
        <div className="card" key={a.id}>
          <h3>{a.titulo} <span className={`status ${a.status}`}>{a.status}</span></h3>
          <p>Tipo: {a.tipo}</p>
          <button className="btn" onClick={() => onOpenAtividade(a.id)}>Abrir atividade</button>
        </div>
      ))}
      {finalizado && <button className="btn secondary" onClick={() => onAvaliar(modulo.titulo)}>Avaliar módulo</button>}
    </div>
  )
}
