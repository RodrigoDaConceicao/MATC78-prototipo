import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  onSubmit?: () => void
}

export default function Formulario({ children, onSubmit }: Props) {
  return (
    <form className="formulario" onSubmit={(e) => { e.preventDefault(); onSubmit?.() }}>
      {children}
    </form>
  )
}
