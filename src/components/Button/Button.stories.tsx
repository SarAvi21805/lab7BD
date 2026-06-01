import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './Button'

const meta: Meta<typeof Button> = {
  title: 'Calculator/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' },
    color: { control: 'color' }
  }
}

export default meta

type Story = StoryObj<typeof Button>

export const Default: Story = {
  args: {
    label: '5',
    onClick: () => undefined
  }
}

export const Operation: Story = {
  args: {
    label: '+',
    onClick: () => undefined,
    color: '#2563eb'
  }
}

export const Clear: Story = {
  args: {
    label: 'AC',
    onClick: () => undefined,
    color: '#334155'
  }
}
