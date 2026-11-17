import { createElement, type ComponentPropsWithoutRef, type HTMLAttributes, type ReactNode } from 'react'
import styles from './Text.module.css'

type DisplayVariant = 'display-l' | 'display-s' | 'heading-1' | 'heading-2' | 'heading-3'
type BodyVariant = 'body-l' | 'body-m' | 'body-s' | 'caption'
export type TextVariant = DisplayVariant | BodyVariant
export type TextWeight = 'regular' | 'medium' | 'semibold' | 'bold'
export type TextTone = 'default' | 'muted' | 'action' | 'on-action' | 'inherit'

type TextElement = 'span' | 'p' | 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  | 'strong' | 'em' | 'small' | 'label' | 'legend' | 'time' | 'dt' | 'dd' | 'figcaption' | 'output'

type TextAppearance =
  | { variant: DisplayVariant; weight?: never }
  | { variant?: BodyVariant; weight?: TextWeight }

export type TextProps<Element extends TextElement = 'span'> =
  & Omit<ComponentPropsWithoutRef<Element>, 'children'>
  & TextAppearance
  & { as?: Element; children: ReactNode; tone?: TextTone }

export function Text<Element extends TextElement = 'span'>({
  as,
  variant = 'body-m',
  weight,
  tone = 'default',
  className,
  children,
  ...props
}: TextProps<Element>) {
  const classes = [
    styles.root,
    styles[variant],
    weight && styles[`weight-${weight}`],
    tone !== 'inherit' && styles[`tone-${tone}`],
    className,
  ].filter(Boolean).join(' ')

  return createElement<HTMLAttributes<HTMLElement>>(as ?? 'span', { ...props, className: classes }, children)
}
