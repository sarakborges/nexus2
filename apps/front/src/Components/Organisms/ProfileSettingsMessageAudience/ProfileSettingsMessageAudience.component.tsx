import type { ProfileSettingsMessageAudienceProps } from './ProfileSettingsMessageAudience.types'

import { PreferenceOption } from '@/Components/Molecules/PreferenceOption'
import { PreferenceSelector } from '@/Components/Organisms/PreferenceSelector'
import { useTranslations } from '@/Hooks/Language'

import './ProfileSettingsMessageAudience.style.scss'

export function ProfileSettingsMessageAudience({
  value,
  onChange
}: ProfileSettingsMessageAudienceProps) {
  const { t } = useTranslations()

  const options = [
    {
      value: 'friends',
      label: t('PROFILE_SETTINGS_FRIENDS_ONLY')
    },
    {
      value: 'everyone',
      label: t('PROFILE_SETTINGS_EVERYONE')
    }
  ] as const

  return (
    <section className="profile-settings-message-audience__section">
      <p>{t('PROFILE_SETTINGS_MESSAGES_DESCRIPTION')}</p>
      <PreferenceSelector title={t('PROFILE_SETTINGS_MESSAGES')}>
        {options.map((option) => (
          <PreferenceOption
            key={option.value}
            label={option.label}
            isSelected={value === option.value}
            onSelect={() => onChange(option.value)}
          />
        ))}
      </PreferenceSelector>
    </section>
  )
}
