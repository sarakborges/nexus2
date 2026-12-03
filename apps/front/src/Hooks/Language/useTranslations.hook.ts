import type { UseTranslationsResult } from './useTranslations.types'

import type { LanguagePreference } from '@/Constants/languages'
import { translate } from '@/Helpers/Language'
import { useUpdateSettings } from '@/Hooks/Settings/useUpdateSettings.hook'
import { useSystemPreferences } from '@/Hooks/System/useSystemPreferences.hook'
import { useSettingsStore } from '@/Stores/Settings.store'
import type {
  TranslationKey,
  TranslationReplacements
} from '@/Types/Translation.type'

export function useTranslations(): UseTranslationsResult {
  const languagePreference = useSettingsStore(
    (state) => state.settings.language
  )
  const { updateSettings, isUpdating } = useUpdateSettings()
  const { language: systemLanguage } = useSystemPreferences()
  const language =
    languagePreference === 'system' ? systemLanguage : languagePreference
  const setLanguage = (nextLanguage: LanguagePreference) =>
    updateSettings({ language: nextLanguage })
  const t = (
    key: TranslationKey,
    replacements?: TranslationReplacements
  ): string => translate(language, key, replacements)
  return { language, languagePreference, setLanguage, t, isUpdating }
}
