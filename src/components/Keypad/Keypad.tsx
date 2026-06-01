import { Button } from '../Button/Button'
import { keypadLayout } from './keypadLayout'
import { gridStyle } from './keypadStyle'
import { handleAction } from './keypadHandler'
import type { Props } from './keypadHandler'

export type { Props }

export const Keypad = (props: Props) => (
  <div style={gridStyle}>
    {keypadLayout.map((btn) => (
      <Button key={btn.label} label={btn.label} color={btn.color}
        style={btn.wide ? { gridColumn: 'span 2' } : undefined}
        onClick={() => handleAction(btn.action, btn.value ?? btn.label, props)} />
    ))}
  </div>
)
