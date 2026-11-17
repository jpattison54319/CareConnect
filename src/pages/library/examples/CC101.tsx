import { useState } from 'react'
import { IconButton } from '../../../design-system/components/button/Button'
import { profileAvatarSrc } from '../../../design-system/components/icon/brand-assets'
import { Icon, type IconName } from '../../../design-system/components/icon/Icon'
import { Text, type TextWeight } from '../../../design-system/components/text/Text'
import { Wordmark } from '../../../design-system/components/text/Wordmark'
import { useTheme } from '../../../design-system/theme/useTheme'
import styles from './CC101.module.css'

const levels = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]

const colorScales = [
  { name: 'Grayscale', family: 'grayscale', source: 'Pale wall and dark screen' },
  { name: 'Brand', family: 'brand', source: 'Classroom ceiling' },
  { name: 'Secondary', family: 'secondary', source: 'Sky and playground slide' },
  { name: 'Birch', family: 'birch', source: 'Classroom furniture' },
] as const

const statusScales = [
  { name: 'Error', family: 'error', source: 'Playground structure and red classroom objects' },
  { name: 'Attention', family: 'attention', source: 'Yellow playground roof' },
  { name: 'Confirmed', family: 'confirmed', source: 'Classroom green furnishings' },
] as const

type ColorScale = (typeof colorScales)[number] | (typeof statusScales)[number]

function Palette({ scales }: { scales: readonly ColorScale[] }) {
  const { tokens } = useTheme()

  return scales.map(({ name, family, source }) => (
    <section key={family} className={styles.scale} aria-label={name}>
      <div className={styles.scaleHeader}>
        <Text as="h3" variant="body-l" weight="bold">{name}</Text>
        <Text as="p" variant="body-s" tone="muted">{source}</Text>
      </div>
      <ul className={styles.swatches}>
        {(family === 'grayscale' ? [0, ...levels] : levels).map(level => {
          const token = `--cc-${family}-${level}` as const
          const ink = level >= (family === 'grayscale' ? 500 : 600)
            ? 'var(--cc-grayscale-0)'
            : 'var(--cc-grayscale-900)'

          return (
            <li key={level} data-palette-token={token}>
              <Text
                as="div"
                variant="body-s"
                weight="bold"
                tone="inherit"
                className={styles.color}
                style={{ backgroundColor: `var(${token})`, color: ink }}
              >
                {level}
              </Text>
              <Text variant="caption" tone="muted" className={styles.hex}>{tokens[token]}</Text>
            </li>
          )
        })}
      </ul>
    </section>
  ))
}

const headingSamples = [
  { variant: 'display-l', text: 'Find a daycare', label: 'Display L · 48 / 54' },
  { variant: 'display-s', text: 'Find a daycare', label: 'Display S · 36 / 42' },
  { variant: 'heading-1', text: 'Compare daycares', label: 'Heading 1 · 24 / 30' },
  { variant: 'heading-2', text: 'Your priorities', label: 'Heading 2 · 20 / 26' },
  { variant: 'heading-3', text: 'Pickup and drop-off', label: 'Heading 3 · 18 / 24' },
] as const

const bodySamples = [
  { variant: 'body-l', label: 'Body L · 18 / 28' },
  { variant: 'body-m', label: 'Body M · 16 / 24' },
  { variant: 'body-s', label: 'Body S · 14 / 20' },
  { variant: 'caption', label: 'Caption · 12 / 16' },
] as const

const weights = [
  ['regular', 'Regular'],
  ['medium', 'Medium'],
  ['semibold', 'SemiBold'],
  ['bold', 'Bold'],
] as const satisfies readonly (readonly [TextWeight, string])[]

function TypographySpecimens() {
  return (
    <div className={styles.typography}>
      <section>
        <Text as="h3" variant="body-l" weight="bold">Display and headings</Text>
        <ul className={styles.headingSamples}>
          {headingSamples.map(({ label, text, variant }) => (
            <li className={styles.headingSample} key={variant}>
              <Text as="p" variant={variant} data-specimen={variant}>{text}</Text>
              <Text variant="body-s" tone="muted">{label}</Text>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <Text as="h3" variant="body-l" weight="bold">Body text</Text>
        <div className={styles.bodySamples}>
          {bodySamples.map(({ label, variant }) => (
            <section className={styles.bodySample} key={variant}>
              <Text as="h4" variant="body-m" weight="bold">{label}</Text>
              <div className={styles.weights}>
                {weights.map(([weight, title]) => (
                  <div key={weight}>
                    <Text as="p" variant="caption" tone="muted">{title}</Text>
                    <Text as="p" variant={variant} weight={weight} data-specimen={`${variant}-${weight}`}>
                      Pickup at{' '}<br />six today.
                    </Text>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </div>
  )
}

const iconExamples = [
  ['money', 'Tuition'],
  ['calendar', 'Availability'],
  ['stars', 'Parent experiences'],
  ['chevron-down', 'Profile menu'],
  ['card-add', 'Add provider'],
  ['add', 'Add'],
  ['star-filled', 'Review star'],
  ['chevron', 'Back to results', styles.backChevron],
  ['expand', 'Expand provider details'],
  ['board-arrow-left', 'Tracking board back'],
  ['board-chevron', 'Tracking board arrow', styles.boardChevron],
] as const satisfies readonly (readonly [IconName, string, string?])[]

function BrandSpecimens() {
  const [showHours, setShowHours] = useState(false)

  return (
    <>
      <div className={styles.wordmarks}>
        <div className={styles.lightHeader}><Wordmark /></div>
        <div className={styles.darkHeader}><Wordmark inverse /></div>
      </div>
      <ul className={styles.icons}>
        <li className={styles.iconExample}>
          <img src={profileAvatarSrc} width={36} height={36} alt="" />
          <Text variant="body-s">Profile photo</Text>
        </li>
        {iconExamples.map(([name, label, className]) => (
          <li className={styles.iconExample} key={name}>
            <Icon name={name} className={className} />
            <Text variant="body-s">{label}</Text>
          </li>
        ))}
        <li className={styles.iconExample}>
          <Icon name="star-filled" label="One review star" />
          <Text variant="body-s">Labelled icon</Text>
        </li>
        <li className={styles.iconExample}>
          <span className={styles.inverseIcon}><Icon name="add-inverse" /></span>
          <Text variant="body-s">Add on primary action</Text>
        </li>
      </ul>
      <div className={styles.hours}>
        <Icon name="clock" />
        <Text variant="body-m" weight="medium">7:00 AM – 6:00 PM</Text>
        <IconButton
          icon={<Icon name={showHours ? 'hours-collapse' : 'hours-expand'} />}
          label={showHours ? 'Hide weekly hours' : 'Show weekly hours'}
          aria-expanded={showHours}
          aria-controls="cc101-weekly-hours"
          onClick={() => setShowHours(shown => !shown)}
          size="compact"
          variant="tertiary"
        />
      </div>
      <Text as="p" id="cc101-weekly-hours" variant="body-s" tone="muted" hidden={!showHours}>
        Monday–Friday, 7:00 AM – 6:00 PM
      </Text>
    </>
  )
}

function SectionHeading({ children }: { children: string }) {
  return <Text as="h2" variant="heading-1" className={styles.sectionTitle}>{children}</Text>
}

export default function CC101() {
  return (
    <div className={styles.specimens}>
      <section>
        <SectionHeading>Color scales</SectionHeading>
        <Palette scales={colorScales} />
      </section>
      <section>
        <SectionHeading>System status colors</SectionHeading>
        <Palette scales={statusScales} />
      </section>
      <section>
        <SectionHeading>Typography scale</SectionHeading>
        <TypographySpecimens />
      </section>
      <section>
        <SectionHeading>Wordmark and icons</SectionHeading>
        <BrandSpecimens />
      </section>
    </div>
  )
}
