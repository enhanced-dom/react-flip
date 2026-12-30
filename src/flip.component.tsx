import { withReactAdapter } from '@enhanced-dom/react'
import { FlipWebComponent, type FlipWebComponentAttributes } from '@enhanced-dom/flip'
import { type DetailedHTMLProps, type HTMLAttributes } from 'react'

export type FlipProps = FlipWebComponentAttributes & DetailedHTMLProps<HTMLAttributes<FlipWebComponent>, FlipWebComponent>

export const Flip = withReactAdapter<
  FlipWebComponent,
  never[],
  typeof FlipWebComponent,
  FlipProps,
  { class?: string; style?: string },
  'renderer' | 'tag' | 'identifier' | 'orientations' | 'parts' | 'slots' | 'cssVariables',
  Record<string, never>
>({
  type: FlipWebComponent,
  hoistedProps: ['renderer', 'tag', 'identifier', 'orientations', 'parts', 'slots', 'cssVariables'],
})
