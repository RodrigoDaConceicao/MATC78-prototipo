import { useState } from 'react'
import { videos } from '../data/mock'
import AlternativasResposta from '../components/AlternativasResposta'

interface Props {
  videoId: string
  onBack: () => void
  onPassoAnterior?: () => void
  onPassoProximo?: () => void
}

export default function VideoView({ videoId, onBack, onPassoAnterior, onPassoProximo }: Props) {
  const video = videos.find((v) => v.id === videoId)
  const [perguntaAtual, setPerguntaAtual] = useState(0)
  const [selecionada, setSelecionada] = useState<number | null>(null)
  const [confirmada, setConfirmada] = useState(false)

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

  return (
    <div className="passo-view">
      <button className="btn secondary" onClick={onBack}>← Voltar</button>
      <h2>{video.titulo}</h2>
      <div className="card">
        <div className="video-player">
          <div className="video-placeholder">▶ Vídeo (mockado) — {video.duracao}</div>
        </div>
        <p>Pergunta {perguntaAtual + 1} de {video.perguntas.length}</p>
        <h3>{pergunta.pergunta}</h3>
        <AlternativasResposta alternativas={pergunta.alternativas} selecionada={selecionada} onSelecionar={setSelecionada} confirmada={confirmada} correta={correta} />
        {!confirmada && (
          <button className="btn" disabled={selecionada === null} onClick={() => setConfirmada(true)}>Confirmar resposta</button>
        )}
        {confirmada && (
          <div className="card">
            <h3>{correta ? '✓ Correto' : '✗ Incorreto'}</h3>
            <p>{pergunta.feedback}</p>
            {perguntaAtual < video.perguntas.length - 1 && (
              <button className="btn" onClick={proxima}>Próxima pergunta</button>
            )}
            {perguntaAtual === video.perguntas.length - 1 && (
              <p><strong>Fim do vídeo.</strong></p>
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
