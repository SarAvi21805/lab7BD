import './index.css'
import { Display } from './components/Display/Display'
import { Keypad } from './components/Keypad/Keypad'
import { useCalculator } from './hooks/useCalculator'
import { shellStyle, cardStyle, headerStyle } from './appStyles'

export const App = () => {
  const calc = useCalculator()
  return (
    <main style={shellStyle}>
      <section style={cardStyle}>
        <h1 style={headerStyle}>Calculadora Objetivos</h1>
        <Display value={calc.display} />
        <Keypad onDigit={calc.handleDigit} onDot={calc.handleDot}
          onOp={calc.handleOp} onEqual={calc.handleEqual}
          onClear={calc.handleClear} onToggleSign={calc.handleToggleSign} />
      </section>
    </main>
  )
}
