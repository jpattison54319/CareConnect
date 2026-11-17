import styles from './Icon.module.css'

const brandAssetPath = `${import.meta.env.BASE_URL}assets/brand/`

const icons = {
  add: { width: 20, height: 20 }, // 363:820
  'add-inverse': { width: 20, height: 20 }, // 363:797
  'board-arrow-left': { width: 35, height: 28 }, // 606:10081, including the drop shadow.
  'board-chevron': { width: 15, height: 8 }, // 606:10113
  calendar: { width: 24, height: 24 }, // 721:5599
  'card-add': { width: 16, height: 16 }, // I481:1416;481:1388
  chevron: { width: 20, height: 20 }, // 566:8726
  'chevron-down': { width: 24, height: 24 }, // 344:5917
  clock: { width: 18, height: 18 }, // 575:2301
  expand: { width: 16, height: 16 }, // 566:9528, centered in the 24px control 566:9527.
  'hours-collapse': { width: 16, height: 16 }, // Expanded hours variant in 575:2338.
  'hours-expand': { width: 16, height: 16 }, // 575:2305
  money: { width: 28, height: 28 }, // 721:5593
  'star-filled': { width: 16, height: 16 }, // 566:8990
  stars: { width: 28, height: 28 }, // 721:5606
} as const

export type IconName = keyof typeof icons

export type IconProps = {
  name: IconName
  size?: number
  label?: string
  className?: string
}

export function Icon({ name, size, label, className }: IconProps) {
  const { width, height } = icons[name]
  const classes = [styles.icon, className].filter(Boolean).join(' ')

  return (
    <img
      alt={label ?? ''}
      aria-hidden={label ? undefined : true}
      className={classes}
      draggable={false}
      height={size === undefined ? height : size * height / width}
      src={`${brandAssetPath}${name}.svg`}
      width={size ?? width}
    />
  )
}
