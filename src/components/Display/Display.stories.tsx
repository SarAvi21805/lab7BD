import type { Meta, StoryObj } from '@storybook/react'
import { Display } from './Display'

const meta: Meta<typeof Display> = {
  title: 'Calculator/Display',
  component: Display,
  tags: ['autodocs']
}

export default meta

type Story = StoryObj<typeof Display>

export const Default: Story = {
  args: {
    value: '12345'
  }
}

export const ErrorState: Story = {
  args: {
    value: 'ERROR'
  }
}
