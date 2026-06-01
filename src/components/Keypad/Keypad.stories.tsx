import type { Meta, StoryObj } from '@storybook/react'
import { Keypad } from './Keypad'

const meta: Meta<typeof Keypad> = {
  title: 'Calculator/Keypad',
  component: Keypad,
  tags: ['autodocs']
}

export default meta

type Story = StoryObj<typeof Keypad>

export const FullKeyboard: Story = {
  args: {
    onDigit: () => undefined,
    onDot: () => undefined,
    onOp: () => undefined,
    onEqual: () => undefined,
    onClear: () => undefined,
    onToggleSign: () => undefined
  }
}
