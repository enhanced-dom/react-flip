import React, { type CSSProperties, useState } from 'react'
import { FlipWebComponent } from '@enhanced-dom/flip'

import { Flip } from '../src'
import * as styles from './app.pcss'

export const App = () => {
  const [flipped, setFlipped] = useState(0)

  return (
    <Flip
      className={styles.wrapper}
      style={{ [FlipWebComponent.cssVariables.flipped]: flipped } as CSSProperties}
      onClick={() => setFlipped(1 - flipped)}
    >
      <span slot="front" className={`${styles.face} ${styles.front}`}>
        Front (click me)
      </span>
      <span slot="back" className={`${styles.face} ${styles.back}`}>
        Back
      </span>
    </Flip>
  )
}
