import { colorTokens } from './color-tokens'
import type { Theme } from './theme'

const typography = {
  '--cc-font-display': "'Baloo 2', system-ui, sans-serif",
  '--cc-font-body': "'Atkinson Hyperlegible Next', system-ui, sans-serif",
  '--cc-font-legacy': "'Inter', system-ui, sans-serif", // Standalone ZIP example, 332:5173.
  '--cc-letter-spacing-text': '0px', // Typography scale, 353:392.

  '--cc-font-size-display-l': '3rem', // 353:400
  '--cc-line-height-display-l': '3.375rem',
  '--cc-font-size-display-s': '2.25rem', // 353:404
  '--cc-line-height-display-s': '2.625rem',
  '--cc-font-size-heading-1': '1.5rem', // 353:408
  '--cc-line-height-heading-1': '1.875rem',
  '--cc-font-size-heading-2': '1.25rem', // 353:412
  '--cc-line-height-heading-2': '1.625rem',
  '--cc-font-size-heading-3': '1.125rem', // 353:416
  '--cc-line-height-heading-3': '1.5rem',
  '--cc-font-size-body-l': '1.125rem', // 353:422 to 353:431
  '--cc-line-height-body-l': '1.75rem',
  '--cc-font-size-body-m': '1rem', // 353:436 to 353:445
  '--cc-line-height-body-m': '1.5rem',
  '--cc-font-size-body-s': '0.875rem', // 353:450 to 353:459
  '--cc-line-height-body-s': '1.25rem',
  '--cc-font-size-caption': '0.75rem', // 353:464 to 353:473
  '--cc-line-height-caption': '1rem',
  '--cc-weight-regular': '400',
  '--cc-weight-medium': '500',
  '--cc-weight-semibold': '600',
  '--cc-weight-bold': '700',
} as const

// Figma's HFD / Semantic collection (240:1), as used by the V2 component instances.
const geometry = {
  '--cc-space-0': '0px',
  '--cc-space-4': '4px',
  '--cc-space-8': '8px',
  '--cc-space-12': '12px',
  '--cc-space-16': '16px',
  '--cc-space-20': '20px',
  '--cc-space-24': '24px',
  '--cc-space-32': '32px',
  '--cc-space-40': '40px',
  '--cc-space-48': '48px',
  '--cc-space-64': '64px',
  '--cc-space-80': '80px',
  '--cc-radius-0': '0px',
  '--cc-radius-6': '6px',
  '--cc-radius-8': '8px',
  '--cc-radius-12': '12px',
  '--cc-radius-16': '16px',
  '--cc-radius-24': '24px',
} as const

export const careConnectTheme = {
  id: 'careconnect',
  tokens: {
    ...colorTokens,
    ...typography,
    ...geometry,

    '--cc-color-background': colorTokens['--cc-grayscale-50'], // Design system sheets 353:100, 353:282 and 353:392.
    '--cc-color-page': colorTokens['--cc-birch-100'], // Guest and member surfaces 332:5559 and 613:10689.
    '--cc-color-surface': colorTokens['--cc-grayscale-0'], // Header instance 340:5859.
    '--cc-color-surface-muted': colorTokens['--cc-grayscale-100'], // Grayscale surface swatch 353:112.
    '--cc-color-text': colorTokens['--cc-grayscale-900'], // Typography specimen 353:400.
    '--cc-color-text-muted': colorTokens['--cc-grayscale-600'], // Typography specimen annotation 353:401.
    '--cc-color-border': colorTokens['--cc-grayscale-200'], // Design system divider 353:103.
    '--cc-color-control-border': colorTokens['--cc-brand-300'], // Member ZIP I613:10692;721:5508;556:7818.
    '--cc-color-action': colorTokens['--cc-brand-700'], // Primary button 334:5690.
    '--cc-color-action-active': colorTokens['--cc-brand-500'], // Pressed primary button 334:5688.
    '--cc-color-on-action': colorTokens['--cc-grayscale-0'], // Primary button text 334:5691.
    '--cc-color-focus': colorTokens['--cc-brand-700'], // Emphasized guest ZIP I469:4226;721:5508;556:7818.
    '--cc-color-wordmark': colorTokens['--cc-brand-950'], // Light wordmark 334:5666.
    '--cc-color-wordmark-inverse': colorTokens['--cc-brand-50'], // Dark wordmark I406:4049;334:5666.

    '--cc-font-numeric': typography['--cc-font-body'], // Numeric profile text 566:8736.
    '--cc-font-size-body': typography['--cc-font-size-body-m'],
    '--cc-font-size-small': typography['--cc-font-size-body-s'],
    '--cc-font-size-title': typography['--cc-font-size-heading-1'],
    '--cc-font-size-heading': typography['--cc-font-size-heading-3'],
    '--cc-font-weight-body': typography['--cc-weight-regular'],
    '--cc-font-weight-emphasis': typography['--cc-weight-semibold'],
    '--cc-line-height-body': typography['--cc-line-height-body-m'],
    '--cc-line-height-heading': typography['--cc-line-height-heading-1'],
    '--cc-letter-spacing-heading': typography['--cc-letter-spacing-text'],
    '--cc-border-width': '1px', // Member ZIP I613:10692;721:5508;556:7818.
    '--cc-control-height': '44px', // Guest and member ZIP field shape 556:7818.
    '--cc-control-radius': geometry['--cc-radius-8'], // Guest and member ZIP field shape 556:7818.
    '--cc-control-padding': geometry['--cc-space-12'], // Primary button 334:5690.
    '--cc-focus-width': '2px', // Emphasized guest ZIP I469:4226;721:5508;556:7818.
  },
} as const satisfies Theme
