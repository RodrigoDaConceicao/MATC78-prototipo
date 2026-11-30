import { useState } from 'react'

export default function PreferenciasAcessibilidadeView() {
  const [legendas, setLegendas] = useState(false)
  const [transcricao, setTranscricao] = useState(false)
  const [alternativas, setAlternativas] = useState(false)
  const [salvo, setSalvo] = useState(false)

  return (
    <div>
      <h2>Preferências de acessibilidade</h2>
      <div className="card">
        <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 400 }}>
          <input type="checkbox" checked={legendas} onChange={(e) => setLegendas(e.target.checked)} />
          Legendas
        </label>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 400 }}>
          <input type="checkbox" checked={transcricao} onChange={(e) => setTranscricao(e.target.checked)} />
          Transcrição
        </label>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 400 }}>
          <input type="checkbox" checked={alternativas} onChange={(e) => setAlternativas(e.target.checked)} />
          Alternativas acessíveis
        </label>
        <button className="btn" onClick={() => setSalvo(true)}>Salvar preferências</button>
        {salvo && <p>✓ Preferências salvas (mockado).</p>}
      </div>
    </div>
  )
}
