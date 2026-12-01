import { useState } from 'react'
import Formulario from '../components/Formulario'

interface Props {
  onOpenCanais: () => void
}

export default function ApoioView({ onOpenCanais }: Props) {
  const [categoria, setCategoria] = useState('')
  const [descricao, setDescricao] = useState('')
  const [enviado, setEnviado] = useState(false)

  if (enviado) {
    return (
      <div>
        <h2>Apoio</h2>
        <div className="card">
          <h3>✓ Solicitação enviada</h3>
          <p>Sua solicitação foi registrada (mockada). O responsável pelo treinamento será contatado.</p>
          <button className="btn secondary" onClick={() => { setEnviado(false); setCategoria(''); setDescricao('') }}>Nova solicitação</button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <h2>Apoio</h2>
      <div className="card">
        <Formulario onSubmit={() => setEnviado(true)}>
        <label>Categoria da dificuldade</label>
        <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
          <option value="">Selecione...</option>
          <option value="conteudo">Conteúdo</option>
          <option value="acesso">Acesso</option>
          <option value="acessibilidade">Acessibilidade</option>
          <option value="outro">Outro</option>
        </select>
        <label>Descrição</label>
        <textarea value={descricao} onChange={(e) => setDescricao(e.target.value)} rows={4} placeholder="Descreva sua dificuldade..." />
        <button className="btn" disabled={!categoria || !descricao.trim()} type="submit">Enviar solicitação</button>
        <button className="btn secondary" type="button" onClick={onOpenCanais}>Consultar canais institucionais</button>
        </Formulario>
      </div>
    </div>
  )
}
