import { modulos } from '../data/mock'

export default function CatalogoView() {
  return (
    <div>
      <h2>Catálogo de módulos</h2>
      <button className="btn">+ Novo módulo</button>
      {modulos.map((m) => (
        <div className="card" key={m.id}>
          <h3>{m.titulo} <span className={`status ${m.status}`}>{m.status}</span></h3>
          <p>Versão: {m.versao} · {m.atividades.length} atividade(s)</p>
          <p>{m.objetivos.join(' · ')}</p>
        </div>
      ))}
    </div>
  )
}
