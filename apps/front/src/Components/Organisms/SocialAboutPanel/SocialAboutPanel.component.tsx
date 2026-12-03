import type { SocialAboutPanelProps } from './SocialAboutPanel.types'

import { SocialPanel } from '@/Components/Atoms/SocialPanel'

export function SocialAboutPanel({
  title,
  actions,
  notice,
  children
}: SocialAboutPanelProps) {
  return (
    <SocialPanel className="social-panel--about">
      <header className="social-panel__header">
        <h2 className="social-panel__title">{title}</h2>
        {actions && (
          <div className="social-panel__header-actions">{actions}</div>
        )}
      </header>
      {notice}
      {children}
    </SocialPanel>
  )
}
