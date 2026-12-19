export const PRIORIDADES = [
  {
    valor: 'BAIXA',
    rotulo: 'Baixa',
    estilo: 'border-stage-1-ink/30 bg-stage-1-soft text-stage-1-ink',
    borda: 'border-l-stage-1',
  },
  {
    valor: 'MEDIA',
    rotulo: 'Média',
    estilo: 'border-warning-line bg-warning-bg text-warning-ink',
    borda: 'border-l-warning-ink',
  },
  {
    valor: 'ALTA',
    rotulo: 'Alta',
    estilo: 'border-danger-line bg-danger-bg text-danger-ink',
    borda: 'border-l-danger-ink',
  },
]

export const PRIORIDADE_PADRAO = 'MEDIA'

export function prioridadeInfo(valor) {
  return (
    PRIORIDADES.find((prioridade) => prioridade.valor === valor) ??
    PRIORIDADES[1]
  )
}
