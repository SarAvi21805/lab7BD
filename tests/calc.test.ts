import { describe, expect, test } from 'vitest'
import { calculate, formatDisplay } from '../src/utils/calculatorUtils'

describe('Calculator logic', () => {
  test('adds two numbers', () => {
    expect(calculate(2, 3, '+')).toBe(5)
  })

  test('subtracting to a negative value returns ERROR', () => {
    expect(calculate(5, 10, '-')).toBe('ERROR')
  })

  test('division result is formatted to nine characters', () => {
    expect(formatDisplay(calculate(22, 7, '/'))).toBe('3.1428571')
  })

  test('modulo works for positive values', () => {
    expect(calculate(10, 3, '%')).toBe(1)
  })

  test('division by zero returns ERROR', () => {
    expect(calculate(10, 0, '/')).toBe('ERROR')
  })

  test('integer results with nine digits are allowed', () => {
    expect(formatDisplay(123456789)).toBe('123456789')
  })

  test('results larger than nine digits display ERROR', () => {
    expect(formatDisplay(1000000000)).toBe('ERROR')
  })

  test('long decimal results are trimmed to nine display chars', () => {
    expect(formatDisplay(1 / 3)).toBe('0.3333333')
  })
})
