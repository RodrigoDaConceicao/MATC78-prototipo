import { trilhas, modulos } from '../data/mock'

export default function TrilhasView() {
  return (
    <div>
      <h2>Trilhas</h2>
      <button className="btn">+ Nova trilha</button>
      {trilhas.map((t) => (
        <div className="card" key={t.id}>
          <h3>{t.nome} <span className={`status ${t.status}`}>{t.status}</span></h3>
          <p>Prazo: {t.prazo}</p>
          <p>Módulos: {t.modulos.map((id) => modulos.find((m) => m.id === id)?.titulo ?? id).join(', ')}</p>
        </div>
      ))}
    </div>
  )
}
