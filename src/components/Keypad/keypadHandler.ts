export interface Props {
  onDigit: (digit: string) => void
  onDot: () => void
  onOp: (operator: string) => void
  onEqual: () => void
  onClear: () => void
  onToggleSign: () => void
}

export const handleAction = (action: string, value: string, {
  onDigit, onDot, onOp, onEqual, onClear, onToggleSign
}: Props) => {
  if (action === 'digit') onDigit(value)
  if (action === 'dot') onDot()
  if (action === 'op') onOp(value)
  if (action === 'equal') onEqual()
  if (action === 'clear') onClear()
  if (action === 'toggle') onToggleSign()
}
