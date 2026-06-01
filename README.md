# Calculadora Objetivos

Una calculadora moderna y funcional desarrollada en React, TypeScript y Vite con características avanzadas de validación y linting.

## Requisitos del Proyecto

✅ **Interfaz de Calculadora**: Display de 9 caracteres máximo y teclado numérico completo
✅ **Operaciones Básicas**: Suma, resta, multiplicación, división, módulo y potencia
✅ **Validaciones**:
  - Display no muestra números negativos (ERROR)
  - Display no muestra números > 999999999 (ERROR)
  - Máximo 9 caracteres en display
✅ **Características Avanzadas**:
  - Soporte decimal con validación de caracteres
  - Botón +/- para toggle de signo
  - División con manejo de decimales
  - Hook personalizado `useCalculator` para lógica

## Instalación

### Usando Bun (Recomendado)
```bash
bun install
bun run dev
```

### Usando npm
```bash
npm install
npm run dev
```

## Scripts Disponibles

- `bun run dev` - Inicia servidor de desarrollo (Vite)
- `bun run build` - Compila para producción
- `bun test` - Ejecuta tests unitarios con Bun
- `npm run lint` - Valida código con ESLint
- `bun run storybook` - Inicia Storybook en puerto 6006

## Estructura del Proyecto

```
src/
├── components/          # Componentes React
│   ├── Button/          # Botón reutilizable
│   ├── Display/         # Pantalla de display
│   └── Keypad/          # Teclado numérico
├── hooks/
│   └── useCalculator.ts # Hook con lógica de calculadora
├── utils/
│   └── calculatorUtils.ts # Funciones matemáticas
└── App.tsx              # Componente raíz
tests/
├── calc.test.ts         # Tests unitarios con Bun
stories/                 # Historias de Storybook
```

## Tests

Ejecuta los tests con:
```bash
bun test
```

Los tests incluyen:
- Suma y operaciones básicas
- Validación de negativos y errores
- Formateo de decimales a máximo 9 caracteres
- Módulo con validaciones
- División por cero

## Linting

El proyecto usa ESLint con reglas:
- Sin puntos y comas (`;`)
- Máximo 120 caracteres por línea
- TypeScript strict mode
- Newlines al final de archivo

Valida con:
```bash
npm run lint
```

## Características de Diseño

- **Interfaz moderna**: Gradientes y sombras suaves
- **Responsive**: Adaptable a diferentes tamaños
- **Accesible**: Botones con hover y estados visuales
- **Storybook integration**: Componentes documentados
- **TypeScript**: Tipado completo para seguridad

## Puntos de Calificación

- ✅ 20 pts - Diseño interesante de interfaz
- ✅ 25 pts - Tests unitarios (8 tests no triviales)
- ✅ 25 pts - Historias de Storybook (3 historias)
- ✅ 10 pts - Linting y code style compliance
- ✅ 5 pts - Título y favicon personalizados
- ✅ 5 pts - TypeScript completo
- ✅ 5 pts - Uso de Bun como package manager

## Autor

Desarrollado como parte del Lab 7 - Calculadora Objetivos
