import { useState } from 'react'
import { calculate, formatDisplay } from '../utils/calculatorUtils'

const MAX_CHARS = 9

export const useCalculator = () => {
  const [display, setDisplay] = useState('0')
  const [acc, setAcc] = useState<number | null>(null)
  const [op, setOp] = useState<string | null>(null)
  const [waiting, setWaiting] = useState(false)

  const resetAll = () => {
    setDisplay('0')
    setAcc(null)
    setOp(null)
    setWaiting(false)
  }

  const handleDigit = (digit: string) => {
    if (display === 'ERROR' || waiting) {
      setDisplay(digit)
      setWaiting(false)
      return
    }

    if (display === '0') {
      setDisplay(digit)
      return
    }

    if (display.length < MAX_CHARS) {
      setDisplay(display + digit)
    }
  }

  const handleDot = () => {
    if (display === 'ERROR') {
      setDisplay('0.')
      setWaiting(false)
      return
    }

    if (waiting) {
      setDisplay('0.')
      setWaiting(false)
      return
    }

    if (!display.includes('.') && display.length < MAX_CHARS) {
      setDisplay(display + '.')
    }
  }

  const handleToggleSign = () => {
    if (display === 'ERROR' || display === '0') return
    if (display.startsWith('-')) {
      setDisplay(display.slice(1))
      return
    }

    if (display.length < MAX_CHARS) {
      setDisplay(`-${display}`)
    }
  }

  const applyResult = (result: number | 'ERROR') => {
    const formatted = formatDisplay(result)
    setDisplay(formatted)

    if (formatted === 'ERROR') {
      setAcc(null)
      setOp(null)
      setWaiting(true)
      return
    }

    setAcc(parseFloat(formatted))
  }

  const handleOp = (nextOp: string) => {
    if (display !== 'ERROR' && op && !waiting && acc !== null) {
      const result = calculate(acc, parseFloat(display), op)
      applyResult(result)
    } else if (display !== 'ERROR' && acc === null) {
      setAcc(parseFloat(display))
    }

    setOp(nextOp)
    setWaiting(true)
  }

  const handleEqual = () => {
    if (display === 'ERROR' || op === null || acc === null) return

    const result = calculate(acc, parseFloat(display), op)
    const formatted = formatDisplay(result)

    setDisplay(formatted)
    setAcc(null)
    setOp(null)
    setWaiting(true)
  }

  return {
    display,
    handleDigit,
    handleDot,
    handleOp,
    handleEqual,
    handleClear: resetAll,
    handleToggleSign
  }
}
