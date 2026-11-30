interface Props {
  alternativas: string[]
  selecionada: number | null
  onSelecionar: (i: number) => void
  confirmada: boolean
  correta: boolean
  disabled?: boolean
}

export default function AlternativasResposta({ alternativas, selecionada, onSelecionar, confirmada, correta, disabled }: Props) {
  return (
    <div className="alternativas">
      {alternativas.map((alt, i) => {
        const selecionadaAqui = selecionada === i
        let classe = 'alternativa'
        if (selecionadaAqui) classe += ' selecionada'
        if (confirmada && selecionadaAqui) classe += correta ? ' correta' : ' incorreta'
        return (
          <label key={i} className={classe}>
            <input
              type="radio"
              name="alternativa"
              checked={selecionadaAqui}
              onChange={() => onSelecionar(i)}
              disabled={disabled || confirmada}
            />
            <span>{alt}</span>
          </label>
        )
      })}
    </div>
  )
}
