import type { CommunityPrivacySelectorProps } from './CommunityPrivacySelector.types'

import { PreferenceOption } from '@/Components/Molecules/PreferenceOption'
import { PreferenceSelector } from '@/Components/Organisms/PreferenceSelector'
import { useTranslations } from '@/Hooks/Language'

export function CommunityPrivacySelector({
  value,
  onChange
}: CommunityPrivacySelectorProps) {
  const { t } = useTranslations()

  const options = [
    {
      value: 'public',
      label: t('COMMUNITY_PRIVACY_PUBLIC'),
      description: t('COMMUNITY_PRIVACY_PUBLIC_DESCRIPTION')
    },
    {
      value: 'private',
      label: t('COMMUNITY_PRIVACY_PRIVATE'),
      description: t('COMMUNITY_PRIVACY_PRIVATE_DESCRIPTION')
    },
    {
      value: 'unlisted',
      label: t('COMMUNITY_PRIVACY_UNLISTED'),
      description: t('COMMUNITY_PRIVACY_UNLISTED_DESCRIPTION')
    }
  ] as const

  return (
    <PreferenceSelector title={t('COMMUNITY_PRIVACY_LABEL')}>
      {options.map((option) => (
        <PreferenceOption
          key={option.value}
          label={option.label}
          description={option.description}
          isSelected={value === option.value}
          onSelect={() => onChange(option.value)}
        />
      ))}
    </PreferenceSelector>
  )
}
