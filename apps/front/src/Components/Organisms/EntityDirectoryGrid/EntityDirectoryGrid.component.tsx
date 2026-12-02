import { AccountDirectoryEntry } from '@/Components/Molecules/AccountDirectoryEntry'
import type { EntityDirectoryGridProps } from './EntityDirectoryGrid.types'

import './EntityDirectoryGrid.style.scss'

export function EntityDirectoryGrid({ entries }: EntityDirectoryGridProps) {
  return (
    <div className="account-card__profile-list account-card__profile-list--grid">
      {entries.map(entry => (
        <AccountDirectoryEntry
          key={entry.id}
          className="account-card__profile-entry account-card__profile-entry--card"
          to={entry.href}
          name={entry.name}
          picture={entry.picture}
          secondary={entry.secondaryText}
          identityClassName="account-card__profile-entry-identity"
          avatarClassName="account-card__profile-entry-avatar"
          copyClassName="account-card__profile-entry-copy"
          nameClassName="account-card__link"
          secondaryClassName="account-card__profile-entry-secondary"
          actions={entry.actions}
        />
      ))}
    </div>
  )
}
