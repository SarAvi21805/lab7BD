import { container } from './Display.styles'

interface Props { value: string }

export const Display = ({ value }: Props) => (
  <div style={container}>
    {value}
  </div>
)
