export type CalcResult = number | 'ERROR'

const MAX_CHARS = 9

export const calculate = (a: number, b: number, op: string): CalcResult => {
  let result = 0

  switch (op) {
    case '+':
      result = a + b
      break
    case '-':
      result = a - b
      break
    case '*':
      result = a * b
      break
    case '/':
      if (b === 0) return 'ERROR'
      result = a / b
      break
    case '%':
      if (b === 0) return 'ERROR'
      result = a % b
      break
    default:
      return 'ERROR'
  }

  if (!Number.isFinite(result) || result < 0 || result > 999999999) return 'ERROR'
  return result
}

export const formatDisplay = (value: CalcResult): string => {
  if (value === 'ERROR') return 'ERROR'
  if (!Number.isFinite(value) || value < 0 || value > 999999999) return 'ERROR'

  const raw = value.toString()
  if (raw.length <= MAX_CHARS) return raw
  if (!raw.includes('.')) return 'ERROR'

  const [integerPart, fractionPart] = raw.split('.')
  if (integerPart.length > MAX_CHARS) return 'ERROR'

  const allowedDecimals = MAX_CHARS - integerPart.length - 1
  if (allowedDecimals <= 0) return 'ERROR'

  return `${integerPart}.${fractionPart.slice(0, allowedDecimals)}`
}
