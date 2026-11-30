import { useState } from 'react'
import Layout, { type Perfil } from './components/Layout'
import TrilhaView from './views/TrilhaView'
import ModuloView from './views/ModuloView'
import ProgressoView from './views/ProgressoView'
import AtividadeView from './views/AtividadeView'
import ApoioView from './views/ApoioView'
import AvaliacaoModal from './views/AvaliacaoModal'
import PainelView from './views/PainelView'
import DetalheFuncionarioView from './views/DetalheFuncionarioView'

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

type View =
  | { kind: 'trilha' }
  | { kind: 'modulo'; moduloId: string }
  | { kind: 'progresso' }
  | { kind: 'atividade'; atividadeId: string; moduloId: string }
  | { kind: 'apoio' }
  | { kind: 'painel' }
  | { kind: 'detalhe'; funcionarioId: string }
  | { kind: 'catalogo' }
  | { kind: 'trilhas' }

export default function App() {
  const [perfil, setPerfil] = useState<Perfil>('funcionario')
  const [view, setView] = useState<View>({ kind: 'trilha' })
  const [avaliacaoModulo, setAvaliacaoModulo] = useState<string | null>(null)

  const nav = perfil === 'funcionario' ? NAV_FUNCIONARIO : NAV_GESTOR
  const activeNav = view.kind === 'modulo' || view.kind === 'atividade' ? 'trilha' : view.kind === 'detalhe' ? 'painel' : view.kind

  const handlePerfil = (p: Perfil) => {
    setPerfil(p)
    setView({ kind: p === 'funcionario' ? 'trilha' : 'painel' })
  }

  const handleNav = (id: string) => {
    setView({ kind: id as 'trilha' | 'progresso' | 'apoio' | 'painel' | 'catalogo' | 'trilhas' })
  }

  return (
    <Layout perfil={perfil} onPerfilChange={handlePerfil} nav={nav} activeNav={activeNav} onNav={handleNav}>
      {view.kind === 'trilha' && (
        <TrilhaView onOpenModulo={(id) => setView({ kind: 'modulo', moduloId: id })} onOpenProgresso={() => setView({ kind: 'progresso' })} />
      )}
      {view.kind === 'modulo' && (
        <ModuloView moduloId={view.moduloId} onBack={() => setView({ kind: 'trilha' })} onOpenAtividade={(id) => setView({ kind: 'atividade', atividadeId: id, moduloId: view.moduloId })}
        onAvaliar={(titulo) => setAvaliacaoModulo(titulo)} />
      )}
      {view.kind === 'atividade' && (
        <AtividadeView atividadeId={view.atividadeId} onBack={() => setView({ kind: 'modulo', moduloId: view.moduloId })} />
      )}
      {view.kind === 'progresso' && (
        <ProgressoView onOpenModulo={(id) => setView({ kind: 'modulo', moduloId: id })} />
      )}
      {view.kind === 'apoio' && <ApoioView />}
      {avaliacaoModulo && <AvaliacaoModal moduloTitulo={avaliacaoModulo} onClose={() => setAvaliacaoModulo(null)} />}
      {view.kind === 'painel' && <PainelView onOpenDetalhe={(id) => setView({ kind: 'detalhe', funcionarioId: id })} />}
      {view.kind === 'detalhe' && <DetalheFuncionarioView funcionarioId={view.funcionarioId} onBack={() => setView({ kind: 'painel' })} />}
      {view.kind === 'catalogo' && <div><h2>Catálogo de módulos</h2><p>Em implementação (task 06).</p></div>}
      {view.kind === 'trilhas' && <div><h2>Trilhas</h2><p>Em implementação (task 06).</p></div>}
    </Layout>
  )
}
