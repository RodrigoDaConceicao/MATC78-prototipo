import { useState } from 'react'
import { videos } from '../data/mock'
import AlternativasResposta from '../components/AlternativasResposta'

interface Props {
  videoId: string
  mode: 'video' | 'questionario'
  onBack: () => void
  onConcluir: () => void
  onPassoAnterior?: () => void
  onPassoProximo?: () => void
}

export default function VideoView({ videoId, mode, onBack, onConcluir, onPassoAnterior, onPassoProximo }: Props) {
  const video = videos.find((v) => v.id === videoId)
  const [perguntaAtual, setPerguntaAtual] = useState(0)
  const [selecionada, setSelecionada] = useState<number | null>(null)
  const [confirmada, setConfirmada] = useState(false)
  const [tempo, setTempo] = useState('00:00')

  if (!video) return <div><p>Vídeo não encontrado.</p><button className="btn secondary" onClick={onBack}>Voltar</button></div>

  const pergunta = video.perguntas[perguntaAtual]
  const correta = selecionada === pergunta.respostaCorreta

  const proxima = () => {
    if (perguntaAtual < video.perguntas.length - 1) {
      setPerguntaAtual(perguntaAtual + 1)
      setSelecionada(null)
      setConfirmada(false)
    }
  }

  const confirmar = () => {
    setConfirmada(true)
    if (correta && perguntaAtual === video.perguntas.length - 1) onConcluir()
  }

  const clicarVideo = () => {
    setTempo(video.duracao)
    onConcluir()
  }

  if (mode === 'video') {
    return (
      <div className="passo-view">
        <button className="btn secondary" onClick={onBack}>← Voltar</button>
        <h2>{video.titulo}</h2>
        <div className="card">
          <div className="video-player" onClick={clicarVideo} style={{ cursor: 'pointer' }}>
            <div className="video-placeholder">▶ Vídeo (mockado) — {tempo} / {video.duracao}</div>
          </div>
          <p>Clique no vídeo para avançar o tempo e concluir o passo.</p>
        </div>
        <div className="passo-footer">
          {onPassoAnterior && <button className="btn secondary" onClick={onPassoAnterior}>← Passo anterior</button>}
          {onPassoProximo && <button className="btn proximo" onClick={onPassoProximo}>Próximo passo →</button>}
        </div>
      </div>
    )
  }

  return (
    <div className="passo-view">
      <button className="btn secondary" onClick={onBack}>← Voltar</button>
      <h2>{video.titulo} — Questionário</h2>
      <div className="card">
        <p>Pergunta {perguntaAtual + 1} de {video.perguntas.length}</p>
        <h3>{pergunta.pergunta}</h3>
        <AlternativasResposta alternativas={pergunta.alternativas} selecionada={selecionada} onSelecionar={setSelecionada} confirmada={confirmada} correta={correta} />
        {!confirmada && (
          <button className="btn" disabled={selecionada === null} onClick={confirmar}>Confirmar resposta</button>
        )}
        {confirmada && (
          <div className="card">
            <h3>{correta ? '✓ Correto' : '✗ Incorreto'}</h3>
            <p>{pergunta.feedback}</p>
            {perguntaAtual < video.perguntas.length - 1 && (
              <button className="btn" onClick={proxima}>Próxima pergunta</button>
            )}
            {perguntaAtual === video.perguntas.length - 1 && (
              <p><strong>Fim do questionário.</strong></p>
            )}
            {!correta && (
              <button className="btn secondary" onClick={() => { setConfirmada(false); setSelecionada(null) }}>Tentar novamente</button>
            )}
          </div>
        )}
      </div>
      <div className="passo-footer">
        {onPassoAnterior && <button className="btn secondary" onClick={onPassoAnterior}>← Passo anterior</button>}
        {onPassoProximo && <button className="btn proximo" onClick={onPassoProximo}>Próximo passo →</button>}
      </div>
    </div>
  )
}
