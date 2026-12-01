import { useState } from 'react'
import { modulos } from '../data/mock'
import Formulario from '../components/Formulario'

interface Props {
  moduloId: string
  onClose: () => void
}

export default function PublicarModuloModal({ moduloId, onClose }: Props) {
  const modulo = modulos.find((m) => m.id === moduloId)
  const [publicado, setPublicado] = useState(false)

  if (!modulo) return null

  const camposPendentes = modulo.objetivos.length === 0 ? ['Objetivos'] : []
  const podePublicar = camposPendentes.length === 0 && modulo.atividades.length > 0

  if (publicado) {
    return (
      <div className="modal-overlay">
        <div className="modal">
          <h3>✓ Módulo publicado</h3>
          <p>"{modulo.titulo}" foi publicado com versão {modulo.versao} (mockado).</p>
          <button className="btn" onClick={onClose}>Fechar</button>
        </div>
      </div>
    )
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Publicar: {modulo.titulo}</h3>
        <Formulario onSubmit={() => setPublicado(true)}>
        <p>Versão: {modulo.versao}</p>
        <p>Objetivos: {modulo.objetivos.length}</p>
        <p>Atividades: {modulo.atividades.length}</p>
        {camposPendentes.length > 0 && (
          <div className="card">
            <h3>Campos pendentes</h3>
            <ul>{camposPendentes.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        )}
        {!podePublicar && <p><strong>Módulo incompleto — permanece em rascunho.</strong></p>}
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <button className="btn" disabled={!podePublicar} type="submit">Publicar</button>
          <button className="btn secondary" type="button" onClick={onClose}>Cancelar</button>
        </div>
        </Formulario>
      </div>
    </div>
  )
}
