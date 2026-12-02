import { useTranslations } from '@/Hooks/Language'

import type { AuthPageLayoutProps } from './AuthPageLayout.types'

import './AuthPageLayout.style.scss'

const AUTH_STORY_FEATURES = [
  {
    number: '01',
    title: 'AUTH_STORY_PROFILES_TITLE',
    description: 'AUTH_STORY_PROFILES_DESCRIPTION'
  },
  {
    number: '02',
    title: 'AUTH_STORY_COMMUNITIES_TITLE',
    description: 'AUTH_STORY_COMMUNITIES_DESCRIPTION'
  },
  {
    number: '03',
    title: 'AUTH_STORY_CONNECTIONS_TITLE',
    description: 'AUTH_STORY_CONNECTIONS_DESCRIPTION'
  }
] as const

export function AuthPageLayout({ children }: AuthPageLayoutProps) {
  const { t } = useTranslations()

  return (
    <main className="auth-split-page">
      <section
        className="auth-split-page__story"
        aria-labelledby="auth-story-title"
      >
        <span className="auth-split-page__brand">NEXUS</span>

        <div className="auth-split-page__intro">
          <p className="auth-split-page__eyebrow">{t('AUTH_STORY_EYEBROW')}</p>
          <h1 id="auth-story-title">{t('AUTH_STORY_TITLE')}</h1>
          <p>{t('AUTH_STORY_DESCRIPTION')}</p>
        </div>

        <div className="auth-split-page__features">
          {AUTH_STORY_FEATURES.map(({ number, title, description }) => (
            <article key={number} className="auth-split-page__feature">
              <span aria-hidden="true">{number}</span>
              <div>
                <h2>{t(title)}</h2>
                <p>{t(description)}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="auth-split-page__footer">{t('AUTH_STORY_FOOTER')}</p>
      </section>

      <section
        className="auth-split-page__form-panel"
        aria-label={t('AUTH_FORM_REGION')}
      >
        {children}
      </section>
    </main>
  )
}
