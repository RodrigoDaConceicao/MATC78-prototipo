import { modulos, trilhas } from '../data/mock'

export type PassosConcluidos = Record<string, boolean>

export function stepKey(moduloId: string, stepId: string): string {
  return `${moduloId}:${stepId}`
}

export function getSteps(moduloId: string): { kind: 'atividade' | 'video' | 'questionario' | 'avaliacao'; id: string; titulo: string }[] {
  const modulo = modulos.find((m) => m.id === moduloId)
  if (!modulo) return []
  return [
    ...modulo.atividades.map((a) => ({ kind: 'atividade' as const, id: a.id, titulo: a.titulo })),
    { kind: 'video', id: 'video', titulo: 'Vídeo' },
    { kind: 'questionario', id: 'questionario', titulo: 'Questionário' },
    { kind: 'avaliacao', id: 'avaliacao', titulo: 'Avaliar módulo' },
  ]
}

export function isStepConcluido(passos: PassosConcluidos, moduloId: string, stepId: string): boolean {
  return !!passos[stepKey(moduloId, stepId)]
}

export function isModuloConcluido(passos: PassosConcluidos, moduloId: string): boolean {
  const steps = getSteps(moduloId)
  return steps.length > 0 && steps.every((s) => isStepConcluido(passos, moduloId, s.id))
}

export function modulosTrilha(trilhaId: string) {
  const trilha = trilhas.find((t) => t.id === trilhaId)
  if (!trilha) return []
  return trilha.modulos.map((id) => modulos.find((m) => m.id === id)!).filter(Boolean).filter((m) => m.status !== 'rascunho')
}

export function percentualTrilha(passos: PassosConcluidos, trilhaId: string): number {
  const lista = modulosTrilha(trilhaId)
  if (lista.length === 0) return 0
  const concluidos = lista.filter((m) => isModuloConcluido(passos, m.id)).length
  return Math.round((concluidos / lista.length) * 100)
}

export function trilhaConcluida(passos: PassosConcluidos, trilhaId: string): boolean {
  const lista = modulosTrilha(trilhaId)
  return lista.length > 0 && lista.every((m) => isModuloConcluido(passos, m.id))
}

export function passosConcluidosModulo(passos: PassosConcluidos, moduloId: string): { concluidos: number; total: number } {
  const steps = getSteps(moduloId)
  const concluidos = steps.filter((s) => isStepConcluido(passos, moduloId, s.id)).length
  return { concluidos, total: steps.length }
}

export function percentualModulo(passos: PassosConcluidos, moduloId: string): number {
  const steps = getSteps(moduloId)
  if (steps.length === 0) return 0
  const concluidos = steps.filter((s) => isStepConcluido(passos, moduloId, s.id)).length
  return Math.round((concluidos / steps.length) * 100)
}
