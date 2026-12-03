import type { SocialPanelProps } from './SocialPanel.types'

import './SocialPanel.style.scss'

export function SocialPanel({
  children,
  className,
  density = 'default',
  ...props
}: SocialPanelProps) {
  const classNames = [
    'social-panel',
    density === 'compact' ? 'social-panel--compact' : null,
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section className={classNames} {...props}>
      {children}
    </section>
  )
}
