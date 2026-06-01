import type { CSSProperties } from 'react'
import { btnStyle } from './Button.styles'

interface Props {
  label: string
  onClick: () => void
  color?: string
  style?: CSSProperties
}

export const Button = ({ label, onClick, color, style }: Props) => (
  <button
    style={{ ...btnStyle, ...(color && { backgroundColor: color }), ...style }}
    onClick={onClick}
  >
    {label}
  </button>
)
