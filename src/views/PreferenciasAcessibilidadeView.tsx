import { useState } from 'react'
import Formulario from '../components/Formulario'

export default function PreferenciasAcessibilidadeView() {
  const [legendas, setLegendas] = useState(false)
  const [transcricao, setTranscricao] = useState(false)
  const [alternativas, setAlternativas] = useState(false)
  const [salvo, setSalvo] = useState(false)

  return (
    <div>
      <h2>Preferências de acessibilidade</h2>
      <div className="card">
        <Formulario onSubmit={() => setSalvo(true)}>
          <label className="checkbox-row">
            Legendas
            <input type="checkbox" checked={legendas} onChange={(e) => setLegendas(e.target.checked)} />
          </label>
          <label className="checkbox-row">
            Transcrição
            <input type="checkbox" checked={transcricao} onChange={(e) => setTranscricao(e.target.checked)} />
          </label>
          <label className="checkbox-row">
            Alternativas acessíveis
            <input type="checkbox" checked={alternativas} onChange={(e) => setAlternativas(e.target.checked)} />
          </label>
          <button className="btn" type="submit">Salvar preferências</button>
          {salvo && <p>✓ Preferências salvas (mockado).</p>}
        </Formulario>
      </div>
    </div>
  )
}
