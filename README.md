React wrapper for the @enhanced-dom/flip component

## Usage

Put the front and back content into the `front` and `back` slots. The flip state lives in the `--flip-flipped` css variable (see `FlipWebComponent.cssVariables`): even values show the front, odd ones the back.

```tsx
import { type CSSProperties, useState } from 'react'
import { FlipWebComponent } from '@enhanced-dom/flip'
import { Flip } from '@enhanced-dom-react/flip'

export const App = () => {
  const [flipped, setFlipped] = useState(0)

  return (
    <Flip
      style={{ [FlipWebComponent.cssVariables.flipped]: flipped } as CSSProperties}
      onClick={() => setFlipped(1 - flipped)}
    >
      <span slot="front">Front</span>
      <span slot="back">Back</span>
    </Flip>
  )
}
```

The component's css is a layer in the `@enhanced-dom/flip` package: include `@enhanced-dom/flip`'s `*.layer.css` files in your css bundle (importing the package from a bundler with a `.css` rule does that).
