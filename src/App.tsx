import { useState } from 'react'
import Layout, { type Perfil } from './components/Layout'

const NAV_FUNCIONARIO = [
  { id: 'trilha', label: 'Trilha' },
  { id: 'progresso', label: 'Progresso' },
  { id: 'apoio', label: 'Apoio' },
]

const NAV_GESTOR = [
  { id: 'painel', label: 'Painel' },
  { id: 'catalogo', label: 'Catálogo' },
  { id: 'trilhas', label: 'Trilhas' },
]

export default function App() {
  const [perfil, setPerfil] = useState<Perfil>('funcionario')
  const [view, setView] = useState('trilha')

  const nav = perfil === 'funcionario' ? NAV_FUNCIONARIO : NAV_GESTOR

  const handlePerfil = (p: Perfil) => {
    setPerfil(p)
    setView(p === 'funcionario' ? 'trilha' : 'painel')
  }

  return (
    <Layout perfil={perfil} onPerfilChange={handlePerfil} nav={nav} activeNav={view} onNav={setView}>
      {view === 'trilha' && <div><h2>Trilha</h2><p>Em implementação (task 02).</p></div>}
      {view === 'progresso' && <div><h2>Progresso</h2><p>Em implementação (task 02).</p></div>}
      {view === 'apoio' && <div><h2>Apoio</h2><p>Em implementação (task 04).</p></div>}
      {view === 'painel' && <div><h2>Painel do gestor</h2><p>Em implementação (task 05).</p></div>}
      {view === 'catalogo' && <div><h2>Catálogo de módulos</h2><p>Em implementação (task 06).</p></div>}
      {view === 'trilhas' && <div><h2>Trilhas</h2><p>Em implementação (task 06).</p></div>}
    </Layout>
  )
}
