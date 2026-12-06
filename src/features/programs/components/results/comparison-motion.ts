import styles from './ComparisonTray.module.css'

function phase(t: number, start: number, end: number) {
  const p = Math.min(1, Math.max(0, (t - start) / (end - start)))
  return p * p * (3 - 2 * p)
}

function box(layer: HTMLElement, style: string, bounds: DOMRect) {
  const element = document.createElement('div')
  element.className = style
  Object.assign(element.style, { left: bounds.left + 'px', top: bounds.top + 'px', width: bounds.width + 'px', height: bounds.height + 'px' })
  layer.append(element)
  return element
}

export function popToken(token: HTMLElement, layer: HTMLElement) {
  const burst = box(layer, styles.burst, token.getBoundingClientRect())
  function copyToken(className: string) {
    const copy = document.createElement('div')
    copy.className = styles.token + ' ' + className
    for (const child of token.children) {
      if (!(child instanceof HTMLButtonElement)) copy.append(child.cloneNode(true))
    }
    burst.append(copy)
    return copy
  }
  const splitAt = 90
  const center = [50, 50]
  const rays = [
    { edge: [0, 13], bend: [27, 30], corner: [0, 0], travel: [-45, -26, -30] },
    { edge: [28, 0], bend: [42, 29], travel: [-4, -42, -22] },
    { edge: [70, 0], bend: [63, 30], corner: [100, 0], travel: [38, -32, 31] },
    { edge: [100, 16], bend: [77, 36], travel: [55, 0, 29] },
    { edge: [100, 77], bend: [74, 66], corner: [100, 100], travel: [35, 30, 34] },
    { edge: [71, 100], bend: [59, 73], travel: [1, 39, 25] },
    { edge: [26, 100], bend: [39, 73], corner: [0, 100], travel: [-36, 30, -35] },
    { edge: [0, 78], bend: [26, 61], travel: [-55, 4, -26] }
  ]
  const polygon = (points: number[][]) => 'polygon(' + points.map(([x, y]) => x + '% ' + y + '%').join(',') + ')'
  const ghost = copyToken(styles.ghost)
  // The whole card shares the press and release, including the instant it separates.
  burst.animate([
    { transform: 'none', easing: 'cubic-bezier(.2,0,.3,1)' },
    { transform: 'rotate(-1.15deg) scale(.971,.95)', offset: .25, easing: 'cubic-bezier(.4,0,.2,1)' },
    { transform: 'rotate(.85deg) scale(1.025,1.045)', offset: .62, easing: 'cubic-bezier(.4,0,.25,1)' },
    { transform: 'none' }
  ], { duration: 144 })
  ghost.animate([{ opacity: 1 }, { opacity: 0 }], { delay: splitAt, duration: 12, fill: 'forwards' })

  const crack = document.createElement('span')
  crack.className = styles.crack
  const seamPoints = rays.flatMap(({ edge, bend }) => {
    const [xOffset, yOffset] = Math.abs(edge[0] - 50) > Math.abs(edge[1] - 50) ? [0, 1.45] : [.65, 0]
    return [center, [bend[0] + xOffset, bend[1] + yOffset], [edge[0] + xOffset, edge[1] + yOffset],
      [edge[0] - xOffset, edge[1] - yOffset], [bend[0] - xOffset, bend[1] - yOffset], center]
  })
  crack.style.clipPath = polygon(seamPoints)
  ghost.append(crack)
  crack.animate([
    { transform: 'scale(.12)', opacity: 0 },
    { transform: 'scale(.93)', opacity: .42 }
  ], { delay: 46, duration: 46, easing: 'ease-out', fill: 'forwards' })

  const flash = document.createElement('span')
  flash.className = styles.flash
  burst.append(flash)
  flash.animate([
    { transform: 'translate(-50%,-50%) scale(.18)', opacity: 0 },
    { transform: 'translate(-50%,-50%) scale(.82)', opacity: .84, offset: .35 },
    { transform: 'translate(-50%,-50%) scale(1.15)', opacity: 0 }
  ], { delay: 72, duration: 98 })

  // Sample a slowing outward impulse and a small downward acceleration.
  // Native animations play these transforms without a JavaScript frame loop.
  function scatterFrames(x: number, y: number, spin: number, isFleck: boolean) {
    return Array.from({ length: 17 }, (_, index) => {
      const t = index / 16
      const distance = -Math.expm1(-3.8 * t) / -Math.expm1(-3.8)
      const fall = (isFleck ? 13 : 5) * t * t
      const shrink = phase(t, 0, 1)
      const scale = isFleck ? .84 - .38 * shrink : 1 - .76 * shrink
      const alpha = 1 - phase(t, isFleck ? .29 : .06, .98)
      return {
        transform: 'translate3d(' + x * distance + 'px,' + (y * distance + fall) + 'px,0) rotate(' +
          spin * distance + 'deg) scale(' + scale + ')',
        opacity: isFleck ? .73 * alpha : alpha
      }
    })
  }

  rays.forEach(({ edge, bend, corner, travel }, index) => {
    const next = rays[(index + 1) % rays.length]
    const [x, y, rotation] = travel
    const fragment = copyToken(styles.fragment)
    const outline = [center, bend, edge, ...(corner ? [corner] : []), next.edge, next.bend]
    fragment.style.clipPath = polygon(outline)
    const pivot = (axis: number) => outline.reduce((sum, point) => sum + point[axis], 0) / outline.length
    fragment.style.transformOrigin = pivot(0) + '% ' + pivot(1) + '%'
    fragment.animate(scatterFrames(x * .33, y * .37, rotation * .42, false),
      { delay: splitAt, duration: 132 + index % 3 * 8, fill: 'forwards' })
  })

  const sparkTrajectories: [number, number, number, string][] = [
    [-50, -8, -115, 'teal'], [-30, -32, -105, 'blue'], [-7, -25, 85, 'amber'],
    [20, -36, 125, 'teal'], [48, -12, 155, 'blue'], [30, 22, 100, 'amber']
  ]
  const sparkAnimations = sparkTrajectories.map(([x, y, rotation, color], index) => {
    const spark = document.createElement('span')
    spark.className = styles.fleck
    spark.dataset.color = color
    if (index % 3 === 1) spark.dataset.shape = 'dot'
    burst.append(spark)
    return spark.animate(scatterFrames(x * .72, y * .76, rotation, true),
      { delay: splitAt + 8 + index % 3 * 4, duration: 176 + index % 2 * 12 })
  })

  void Promise.allSettled(sparkAnimations.map(animation => animation.finished)).then(() => burst.remove())
}

export function captureCard(card: HTMLElement) {
  const image = card.querySelector('img')
  if (!image) return null
  const copy = card.cloneNode(true) as HTMLElement
  copy.removeAttribute('data-provider-id')
  copy.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'))
  copy.querySelector('img')!.style.visibility = 'hidden'
  return { copy, bounds: card.getBoundingClientRect(), photoBounds: image.getBoundingClientRect() }
}

export function flyCard(source: NonNullable<ReturnType<typeof captureCard>>, token: HTMLElement, layer: HTMLElement, onLand: () => void) {
  const start = source.bounds
  const end = token.getBoundingClientRect()
  const flight = box(layer, styles.flight, new DOMRect(0, 0, end.width, end.height))
  const shell = token.cloneNode(true) as HTMLElement
  shell.removeAttribute('data-token-id')
  shell.removeAttribute('data-flying')
  shell.replaceChildren()
  const label = token.querySelector('span')!.cloneNode(true) as HTMLElement
  const image = token.querySelector('img')!.cloneNode() as HTMLImageElement
  const endPhoto = token.querySelector('img')!.getBoundingClientRect()
  const endLabel = token.querySelector('span')!.getBoundingClientRect()
  flight.append(shell, source.copy, image, label)

  // Sample a shared curved path once. The browser composites the layers during playback.
  const duration = 590
  const dx = end.left + end.width / 2 - start.left - start.width / 2
  const dy = end.top + end.height / 2 - start.top - start.height / 2
  const lift = Math.min(94, Math.max(28, Math.hypot(dx, dy) * .21))
  const sweep = Math.abs(dx) < 95 ? -42 : dx * .14
  const mix = (a: number, b: number, p: number) => a + (b - a) * p
  function move(element: HTMLElement, from: DOMRect, to: DOMRect, mode: 'shell' | 'details' | 'image' | 'label') {
    const width = mode === 'details' ? from.width : to.width
    const height = mode === 'details' ? from.height : to.height
    Object.assign(element.style, { position: 'absolute', left: '0', top: '0', width: width + 'px',
      height: height + 'px', minHeight: '0', transformOrigin: '0 0', margin: '0' })
    const frames = Array.from({ length: 31 }, (_, index) => {
      const t = index / 30
      const p = phase(t, 0, .96)
      const morph = phase(t, .09, .86)
      const arc = Math.sin(Math.PI * p)
      const contact = Math.sin(Math.PI * phase(t, .8, 1))
      const w = mix(from.width, to.width, morph) * (1 + .018 * contact)
      const h = mix(from.height, to.height, morph) * (1 - .045 * contact)
      const cx = mix(start.left + start.width / 2, end.left + end.width / 2, p) + sweep * arc
      const cy = mix(start.top + start.height / 2, end.top + end.height / 2, p) - lift * arc
      const x = cx + mix(from.left + from.width / 2 - start.left - start.width / 2,
        to.left + to.width / 2 - end.left - end.width / 2, morph) - w / 2
      const y = cy + mix(from.top + from.height / 2 - start.top - start.height / 2,
        to.top + to.height / 2 - end.top - end.height / 2, morph) - h / 2
      const opacity = mode === 'details' ? 1 - phase(t, .1, .56) : mode === 'label' ? phase(t, .34, .67) : 1
      return { transform: `translate3d(${x}px,${y}px,0) scale(${w / width},${h / height})`, opacity }
    })
    return element.animate(frames, { duration, fill: 'both' })
  }
  const playback = move(shell, start, end, 'shell')
  move(source.copy, start, end, 'details')
  move(image, source.photoBounds, endPhoto, 'image')
  move(label, new DOMRect(start.left + start.width / 2, start.top + 16, endLabel.width, endLabel.height), endLabel, 'label')
  let active = true
  function checkDestination() {
    const current = token.getBoundingClientRect()
    if (Math.abs(current.top - end.top) > 2 || Math.abs(current.left - end.left) > 2) finish()
  }
  function finish() {
    if (!active) return
    active = false
    window.removeEventListener('scroll', checkDestination, true)
    flight.remove()
    onLand()
  }
  playback.onfinish = finish
  window.addEventListener('scroll', checkDestination, true)
  return finish
}
