import { trilhas, modulos } from '../data/mock'
import { useState } from 'react'
import AtribuirTrilhaModal from './AtribuirTrilhaModal'

export default function TrilhasView() {
  const [atribuir, setAtribuir] = useState(false)
  return (
    <div>
      <h2>Trilhas</h2>
      <button className="btn" onClick={() => setAtribuir(true)}>+ Nova trilha</button>
      {trilhas.map((t) => (
        <div className="card" key={t.id}>
          <h3>{t.nome} <span className={`status ${t.status}`}>{t.status}</span></h3>
          <p>Prazo: {t.prazo}</p>
          <p>Módulos: {t.modulos.map((id) => modulos.find((m) => m.id === id)?.titulo ?? id).join(', ')}</p>
        </div>
      ))}
      {atribuir && <AtribuirTrilhaModal onClose={() => setAtribuir(false)} />}
    </div>
  )
}
