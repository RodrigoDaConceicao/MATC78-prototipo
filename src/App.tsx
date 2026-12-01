import { useState } from 'react'
import Layout from './components/Layout'
import LoginView from './views/LoginView'
import TrilhaView from './views/TrilhaView'
import TrilhaDetalheView from './views/TrilhaDetalheView'
import ModuloView from './views/ModuloView'
import ProgressoView from './views/ProgressoView'
import AtividadeView from './views/AtividadeView'
import ApoioView from './views/ApoioView'
import AvaliacaoView from './views/AvaliacaoView'
import PainelView from './views/PainelView'
import DetalheFuncionarioView from './views/DetalheFuncionarioView'
import CatalogoView from './views/CatalogoView'
import TrilhasView from './views/TrilhasView'
import VideoView from './views/VideoView'
import PreferenciasAcessibilidadeView from './views/PreferenciasAcessibilidadeView'
import CanaisInstitucionaisView from './views/CanaisInstitucionaisView'
import RevisaoView from './views/RevisaoView'
import { modulos, type Usuario } from './data/mock'
import { getSteps, stepKey, isStepConcluido, type PassosConcluidos } from './state/passos'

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
  | { kind: 'trilha-detalhe'; trilhaId: string }
  | { kind: 'modulo'; moduloId: string }
  | { kind: 'atividade'; atividadeId: string; moduloId: string }
  | { kind: 'progresso' }
  | { kind: 'apoio' }
  | { kind: 'painel' }
  | { kind: 'detalhe'; funcionarioId: string }
  | { kind: 'catalogo' }
  | { kind: 'trilhas' }
  | { kind: 'video'; videoId: string; moduloId: string; mode: 'video' | 'questionario' }
  | { kind: 'acessibilidade' }
  | { kind: 'canais' }
  | { kind: 'revisao'; atividadeId: string; moduloId: string }
  | { kind: 'avaliacao'; moduloId: string }

type Step = { kind: 'atividade' | 'video' | 'questionario' | 'avaliacao'; id: string }

export default function App() {
  const [usuario, setUsuario] = useState<Usuario | null>(null)
  const [view, setView] = useState<View>({ kind: 'trilha' })
  const [passosConcluidos, setPassosConcluidos] = useState<PassosConcluidos>({})
  const [respostas, setRespostas] = useState<Record<string, { corretas: number; total: number }>>({})

  const concluirPasso = (moduloId: string, stepId: string) => {
    setPassosConcluidos((prev) => ({ ...prev, [stepKey(moduloId, stepId)]: true }))
  }

  const registrarResposta = (atividadeId: string, correta: boolean) => {
    setRespostas((prev) => {
      const atual = prev[atividadeId] ?? { corretas: 0, total: 0 }
      return { ...prev, [atividadeId]: { corretas: atual.corretas + (correta ? 1 : 0), total: atual.total + 1 } }
    })
  }

  if (!usuario) {
    return <LoginView onEntrar={(u) => { setUsuario(u); setView({ kind: u.perfil === 'funcionario' ? 'trilha' : 'painel' }) }} />
  }

  const nav = usuario.perfil === 'funcionario' ? NAV_FUNCIONARIO : NAV_GESTOR
  const activeNav = view.kind === 'modulo' || view.kind === 'atividade' || view.kind === 'video' || view.kind === 'revisao' || view.kind === 'avaliacao' || view.kind === 'trilha-detalhe' ? 'trilha' : view.kind === 'detalhe' ? 'painel' : view.kind === 'canais' ? 'apoio' : view.kind

  const handleNav = (id: string) => {
    setView({ kind: id as 'trilha' | 'progresso' | 'acessibilidade' | 'apoio' | 'painel' | 'catalogo' | 'trilhas' })
  }

  const handleSair = () => {
    setUsuario(null)
    setView({ kind: 'trilha' })
  }

  const openStep = (moduloId: string, step: Step) => {
    if (step.kind === 'atividade') setView({ kind: 'atividade', atividadeId: step.id, moduloId })
    else if (step.kind === 'video') setView({ kind: 'video', videoId: 'v1', moduloId, mode: 'video' })
    else if (step.kind === 'questionario') setView({ kind: 'video', videoId: 'v1', moduloId, mode: 'questionario' })
    else {
      setView({ kind: 'avaliacao', moduloId })
    }
  }

  const stepNav = (moduloId: string, current: Step) => {
    const steps = getSteps(moduloId)
    const idx = steps.findIndex((s) => s.kind === current.kind && s.id === current.id)
    const prev = idx > 0 ? steps[idx - 1] : null
    const next = idx >= 0 && idx < steps.length - 1 ? steps[idx + 1] : null
    const currentConcluido = isStepConcluido(passosConcluidos, moduloId, current.id)
    return {
      onPassoAnterior: prev ? () => openStep(moduloId, prev) : undefined,
      onPassoProximo: next && currentConcluido ? () => openStep(moduloId, next) : undefined,
    }
  }

  return (
    <Layout usuario={usuario} onSair={handleSair} nav={nav} activeNav={activeNav} onNav={handleNav}>
      {view.kind === 'trilha' && (
        <TrilhaView passosConcluidos={passosConcluidos} onOpenTrilha={(id) => setView({ kind: 'trilha-detalhe', trilhaId: id })} />
      )}
      {view.kind === 'trilha-detalhe' && (
        <TrilhaDetalheView trilhaId={view.trilhaId} passosConcluidos={passosConcluidos} onBack={() => setView({ kind: 'trilha' })} onOpenModulo={(id) => setView({ kind: 'modulo', moduloId: id })} />
      )}
      {view.kind === 'modulo' && (
        <ModuloView moduloId={view.moduloId} passosConcluidos={passosConcluidos} onBack={() => setView({ kind: 'trilha' })} onOpenAtividade={(id) => setView({ kind: 'atividade', atividadeId: id, moduloId: view.moduloId })} onAvaliar={() => setView({ kind: 'avaliacao', moduloId: view.moduloId })} onOpenVideo={(id, mode) => setView({ kind: 'video', videoId: id, moduloId: view.moduloId, mode })} />
      )}
      {view.kind === 'atividade' && (
        <AtividadeView atividadeId={view.atividadeId} onBack={() => setView({ kind: 'modulo', moduloId: view.moduloId })} onRevisar={(id) => setView({ kind: 'revisao', atividadeId: id, moduloId: view.moduloId })} onConcluir={(correta) => { registrarResposta(view.atividadeId, correta); concluirPasso(view.moduloId, view.atividadeId) }} {...stepNav(view.moduloId, { kind: 'atividade', id: view.atividadeId })} />
      )}
      {view.kind === 'revisao' && (
        <RevisaoView atividadeId={view.atividadeId} onBack={() => setView({ kind: 'atividade', atividadeId: view.atividadeId, moduloId: view.moduloId })} onNovaTentativa={(id) => setView({ kind: 'atividade', atividadeId: id, moduloId: view.moduloId })} />
      )}
      {view.kind === 'progresso' && (
        <ProgressoView passosConcluidos={passosConcluidos} respostas={respostas} onOpenModulo={(id) => setView({ kind: 'modulo', moduloId: id })} />
      )}
      {view.kind === 'acessibilidade' && <PreferenciasAcessibilidadeView />}
      {view.kind === 'apoio' && <ApoioView onOpenCanais={() => setView({ kind: 'canais' })} />}
      {view.kind === 'canais' && <CanaisInstitucionaisView onBack={() => setView({ kind: 'apoio' })} />}
      {view.kind === 'painel' && <PainelView onOpenDetalhe={(id) => setView({ kind: 'detalhe', funcionarioId: id })} />}
      {view.kind === 'detalhe' && <DetalheFuncionarioView funcionarioId={view.funcionarioId} onBack={() => setView({ kind: 'painel' })} />}
      {view.kind === 'catalogo' && <CatalogoView />}
      {view.kind === 'trilhas' && <TrilhasView />}
      {view.kind === 'video' && (
        <VideoView videoId={view.videoId} mode={view.mode} onBack={() => setView({ kind: 'modulo', moduloId: view.moduloId })} onConcluir={() => concluirPasso(view.moduloId, view.mode === 'video' ? 'video' : 'questionario')} {...stepNav(view.moduloId, { kind: view.mode, id: view.mode })} />
      )}
      {view.kind === 'avaliacao' && (
        <AvaliacaoView moduloTitulo={modulos.find((m) => m.id === view.moduloId)?.titulo ?? ''} onBack={() => setView({ kind: 'modulo', moduloId: view.moduloId })} onConcluir={() => concluirPasso(view.moduloId, 'avaliacao')} {...stepNav(view.moduloId, { kind: 'avaliacao', id: 'avaliacao' })} />
      )}
    </Layout>
  )
}
