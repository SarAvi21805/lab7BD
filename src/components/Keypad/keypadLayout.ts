export interface KeypadButton {
  label: string
  action: string
  value?: string
  color?: string
  wide?: boolean
}

export const keypadLayout: KeypadButton[] = [
  { label: 'AC', action: 'clear', color: '#334155' },
  { label: '±', action: 'toggle' },
  { label: '%', action: 'op', value: '%' },
  { label: '÷', action: 'op', value: '/' },
  { label: '7', action: 'digit' },
  { label: '8', action: 'digit' },
  { label: '9', action: 'digit' },
  { label: '×', action: 'op', value: '*' },
  { label: '4', action: 'digit' },
  { label: '5', action: 'digit' },
  { label: '6', action: 'digit' },
  { label: '−', action: 'op', value: '-' },
  { label: '1', action: 'digit' },
  { label: '2', action: 'digit' },
  { label: '3', action: 'digit' },
  { label: '+', action: 'op', value: '+' },
  { label: '0', action: 'digit', wide: true },
  { label: '.', action: 'dot' },
  { label: '=', action: 'equal', color: '#2563eb' }
]
