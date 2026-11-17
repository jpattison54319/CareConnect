export interface ThemeTokens {
  readonly [token: `--cc-${string}`]: string | undefined
  readonly '--cc-color-background': string
  readonly '--cc-color-surface': string
  readonly '--cc-color-surface-muted': string
  readonly '--cc-color-text': string
  readonly '--cc-color-text-muted': string
  readonly '--cc-color-border': string
  readonly '--cc-color-control-border': string
  readonly '--cc-color-control-border-hover'?: string
  readonly '--cc-color-action': string
  readonly '--cc-color-action-hover'?: string
  readonly '--cc-color-action-active': string
  readonly '--cc-color-on-action': string
  readonly '--cc-color-focus': string
  readonly '--cc-color-disabled-text'?: string
  readonly '--cc-font-body': string
  readonly '--cc-font-numeric': string
  readonly '--cc-font-size-body': string
  readonly '--cc-font-size-small': string
  readonly '--cc-font-size-title': string
  readonly '--cc-font-size-heading': string
  readonly '--cc-font-weight-body': string
  readonly '--cc-font-weight-emphasis': string
  readonly '--cc-line-height-body': string
  readonly '--cc-line-height-heading': string
  readonly '--cc-letter-spacing-heading': string
  readonly '--cc-border-width': string
  readonly '--cc-control-height': string
  readonly '--cc-control-radius': string
  readonly '--cc-control-padding': string
  readonly '--cc-focus-width': string
  readonly '--cc-focus-offset'?: string
  readonly '--cc-interaction-duration'?: string
}

export interface Theme {
  readonly id: string
  readonly tokens: ThemeTokens
}
