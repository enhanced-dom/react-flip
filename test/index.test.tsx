import '@testing-library/jest-dom'
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { FlipWebComponent } from '@enhanced-dom/flip'

import { Flip } from '../src'

// tells react that act() is supported here
;(window as any).IS_REACT_ACT_ENVIRONMENT = true

describe('Flip', () => {
  let container: HTMLDivElement
  let root: Root

  beforeEach(() => {
    container = document.createElement('div')
    document.body.appendChild(container)
    root = createRoot(container)
  })

  afterEach(() => {
    act(() => {
      root.unmount()
    })
    container.remove()
  })

  test('renders the flip webcomponent with its front and back parts', async () => {
    await act(async () => {
      root.render(createElement(Flip, { orientation: FlipWebComponent.orientations.VERTICAL } as any))
    })

    const el = container.querySelector(FlipWebComponent.tag)
    expect(el).not.toBeNull()
    expect(el!.getAttribute('orientation')).toEqual(FlipWebComponent.orientations.VERTICAL)
    expect(el!.shadowRoot?.querySelector(`[part="${FlipWebComponent.parts.FRONT}"]`)).not.toBeNull()
    expect(el!.shadowRoot?.querySelector(`[part="${FlipWebComponent.parts.BACK}"]`)).not.toBeNull()
  })
})
