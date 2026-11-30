import { useState } from 'react'
import Layout from './components/Layout'
import LoginView from './views/LoginView'
import TrilhaView from './views/TrilhaView'
import ModuloView from './views/ModuloView'
import ProgressoView from './views/ProgressoView'
import AtividadeView from './views/AtividadeView'
import ApoioView from './views/ApoioView'
import AvaliacaoModal from './views/AvaliacaoModal'
import PainelView from './views/PainelView'
import DetalheFuncionarioView from './views/DetalheFuncionarioView'
import CatalogoView from './views/CatalogoView'
import TrilhasView from './views/TrilhasView'
import VideoView from './views/VideoView'
import PreferenciasAcessibilidadeView from './views/PreferenciasAcessibilidadeView'
import CanaisInstitucionaisView from './views/CanaisInstitucionaisView'
import RevisaoView from './views/RevisaoView'
import type { Usuario } from './data/mock'

const NAV_FUNCIONARIO = [
  { id: 'trilha', label: 'Trilha' },
  { id: 'progresso', label: 'Progresso' },
  { id: 'acessibilidade', label: 'Acessibilidade' },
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
  | { kind: 'atividade'; atividadeId: string; moduloId: string }
  | { kind: 'progresso' }
  | { kind: 'apoio' }
  | { kind: 'painel' }
  | { kind: 'detalhe'; funcionarioId: string }
  | { kind: 'catalogo' }
  | { kind: 'trilhas' }
  | { kind: 'video'; videoId: string }
  | { kind: 'acessibilidade' }
  | { kind: 'canais' }
  | { kind: 'revisao'; atividadeId: string; moduloId: string }

export default function App() {
  const [usuario, setUsuario] = useState<Usuario | null>(null)
  const [view, setView] = useState<View>({ kind: 'trilha' })
  const [avaliacaoModulo, setAvaliacaoModulo] = useState<string | null>(null)

  if (!usuario) {
    return <LoginView onEntrar={(u) => { setUsuario(u); setView({ kind: u.perfil === 'funcionario' ? 'trilha' : 'painel' }) }} />
  }

  const nav = usuario.perfil === 'funcionario' ? NAV_FUNCIONARIO : NAV_GESTOR
  const activeNav = view.kind === 'modulo' || view.kind === 'atividade' || view.kind === 'video' || view.kind === 'revisao' ? 'trilha' : view.kind === 'detalhe' ? 'painel' : view.kind === 'canais' ? 'apoio' : view.kind

  const handleNav = (id: string) => {
    setView({ kind: id as 'trilha' | 'progresso' | 'acessibilidade' | 'apoio' | 'painel' | 'catalogo' | 'trilhas' })
  }

  const handleSair = () => {
    setUsuario(null)
    setView({ kind: 'trilha' })
  }

  return (
    <Layout usuario={usuario} onSair={handleSair} nav={nav} activeNav={activeNav} onNav={handleNav}>
      {view.kind === 'trilha' && (
        <TrilhaView onOpenModulo={(id) => setView({ kind: 'modulo', moduloId: id })} onOpenProgresso={() => setView({ kind: 'progresso' })} />
      )}
      {view.kind === 'modulo' && (
        <ModuloView moduloId={view.moduloId} onBack={() => setView({ kind: 'trilha' })} onOpenAtividade={(id) => setView({ kind: 'atividade', atividadeId: id, moduloId: view.moduloId })} onAvaliar={(titulo) => setAvaliacaoModulo(titulo)}
        onOpenVideo={(id) => setView({ kind: 'video', videoId: id })} />
      )}
      {view.kind === 'atividade' && (
        <AtividadeView atividadeId={view.atividadeId} onBack={() => setView({ kind: 'modulo', moduloId: view.moduloId })} onRevisar={(id) => setView({ kind: 'revisao', atividadeId: id, moduloId: view.moduloId })} />
      )}
      {view.kind === 'revisao' && (
        <RevisaoView atividadeId={view.atividadeId} onBack={() => setView({ kind: 'atividade', atividadeId: view.atividadeId, moduloId: view.moduloId })} onNovaTentativa={(id) => setView({ kind: 'atividade', atividadeId: id, moduloId: view.moduloId })} />
      )}
      {view.kind === 'progresso' && (
        <ProgressoView onOpenModulo={(id) => setView({ kind: 'modulo', moduloId: id })} />
      )}
      {view.kind === 'acessibilidade' && <PreferenciasAcessibilidadeView />}
      {view.kind === 'apoio' && <ApoioView onOpenCanais={() => setView({ kind: 'canais' })} />}
      {view.kind === 'canais' && <CanaisInstitucionaisView onBack={() => setView({ kind: 'apoio' })} />}
      {view.kind === 'painel' && <PainelView onOpenDetalhe={(id) => setView({ kind: 'detalhe', funcionarioId: id })} />}
      {view.kind === 'detalhe' && <DetalheFuncionarioView funcionarioId={view.funcionarioId} onBack={() => setView({ kind: 'painel' })} />}
      {view.kind === 'catalogo' && <CatalogoView />}
      {view.kind === 'trilhas' && <TrilhasView />}
      {view.kind === 'video' && <VideoView videoId={view.videoId} onBack={() => setView({ kind: 'trilha' })} />}
      {avaliacaoModulo && <AvaliacaoModal moduloTitulo={avaliacaoModulo} onClose={() => setAvaliacaoModulo(null)} />}
    </Layout>
  )
}
