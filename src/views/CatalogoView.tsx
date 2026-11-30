import { modulos } from '../data/mock'
import { useState } from 'react'
import PublicarModuloModal from './PublicarModuloModal'

export default function CatalogoView() {
  const [publicarId, setPublicarId] = useState<string | null>(null)
  return (
    <div>
      <h2>Catálogo de módulos</h2>
      <button className="btn">+ Novo módulo</button>
      {modulos.map((m) => (
        <div className="card" key={m.id}>
          <h3>{m.titulo} <span className={`status ${m.status}`}>{m.status}</span></h3>
          <p>Versão: {m.versao} · {m.atividades.length} atividade(s)</p>
          <p>{m.objetivos.join(' · ')}</p>
          <button className="btn" onClick={() => setPublicarId(m.id)}>Publicar</button>
        </div>
      ))}
      {publicarId && <PublicarModuloModal moduloId={publicarId} onClose={() => setPublicarId(null)} />}
    </div>
  )
}
