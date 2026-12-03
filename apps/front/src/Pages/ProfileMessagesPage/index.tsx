import { useProfileMessagesPage } from './useProfileMessagesPage'

import { ProfileTypeNotice } from '@/Components/Atoms/ProfileTypeNotice'
import { PaginatedListControls } from '@/Components/Molecules/PaginatedListControls'
import { Pagination } from '@/Components/Molecules/Pagination'
import { RequestState } from '@/Components/Molecules/RequestState'
import { NotFoundState } from '@/Components/Organisms/NotFoundState'
import { ProfileMessageComposer } from '@/Components/Organisms/ProfileMessageComposer'
import { ProfileMessageList } from '@/Components/Organisms/ProfileMessageList'
import { ProfileSidebar } from '@/Components/Organisms/ProfileSidebar'
import { AuthenticatedPageState } from '@/Components/Templates/AuthenticatedPageState'
import { SocialPageLayout } from '@/Components/Templates/SocialPageLayout'
import { Tabs } from '@/DesignSystem'
import { useTranslations } from '@/Hooks/Language'

export function ProfileMessagesPage() {
  const { t } = useTranslations()
  const {
    requestedUrl,
    session,
    isAuthInitialized,
    page,
    pageSize,
    setPage,
    query,
    sort,
    setQuery,
    setSort,
    content,
    setContent,
    replyTo,
    handleCancelReply,
    messageTab,
    handleMessageTabChange,
    profileMessagesPageQuery,
    profile,
    viewerRelationship,
    typeCompatibility,
    isProfileOwner,
    totalItems,
    messageItems,
    handleDeleteMessage,
    handleFavoriteMessage,
    handleReplyMessage,
    isMessageActionPending,
    canSendMessage,
    canSubmitMessage,
    uploadEditorImage,
    isSendingMessage,
    hasSendMessageError,
    sendMessageErrorCode,
    handleSubmit
  } = useProfileMessagesPage()

  if (!requestedUrl) return <NotFoundState />
  if (!isAuthInitialized || profileMessagesPageQuery.isLoading) {
    return <AuthenticatedPageState isLoading />
  }
  if (profileMessagesPageQuery.isError) {
    return (
      <AuthenticatedPageState
        isError
        onRetry={() => void profileMessagesPageQuery.refetch()}
      />
    )
  }
  if (!profile) return <NotFoundState />

  return (
    <SocialPageLayout
      sidebar={
        <ProfileSidebar
          profile={profile}
          active="messages"
          relationship={viewerRelationship}
        />
      }
    >
      <div className="social-page__content-stack">
        <ProfileTypeNotice
          isVisible={
            !typeCompatibility.isChecking && !typeCompatibility.isCompatible
          }
          message={t('PROFILE_TYPE_MISMATCH_NOTICE')}
        />
        <header className="account-card__header">
          <div>
            <h1 className="account-card__title">
              {t('PROFILE_MESSAGES_TITLE', { name: profile.name })}
            </h1>
            <p className="account-card__description">
              {t(
                isProfileOwner
                  ? 'PROFILE_MESSAGES_OWNER_DESCRIPTION'
                  : 'PROFILE_MESSAGES_VISITOR_DESCRIPTION'
              )}
            </p>
          </div>
        </header>
        <ProfileMessageComposer
          hasSession={Boolean(session)}
          isProfileOwner={isProfileOwner}
          canSendMessage={canSendMessage}
          content={content}
          onContentChange={setContent}
          canSubmitMessage={canSubmitMessage}
          isSendingMessage={isSendingMessage}
          hasSendMessageError={hasSendMessageError}
          sendMessageErrorCode={sendMessageErrorCode}
          onUploadImage={uploadEditorImage}
          onSubmit={handleSubmit}
          replyToName={replyTo?.name}
          onCancelReply={handleCancelReply}
        />
        {isProfileOwner && (
          <Tabs
            ariaLabel={t('PROFILE_MESSAGES_TABS_LABEL')}
            value={messageTab}
            onChange={handleMessageTabChange}
            options={[
              { value: 'all', label: t('PROFILE_MESSAGES_TAB_ALL') },
              { value: 'favorites', label: t('PROFILE_MESSAGES_TAB_FAVORITES') }
            ]}
          />
        )}
        {totalItems > 0 && (
          <PaginatedListControls
            key={query}
            query={query}
            sort={sort}
            onQueryChange={setQuery}
            onSortChange={setSort}
          />
        )}
        <RequestState
          isLoading={profileMessagesPageQuery.isLoading}
          isFetching={profileMessagesPageQuery.isFetching}
          isError={profileMessagesPageQuery.isError}
          isEmpty={profileMessagesPageQuery.isSuccess && totalItems === 0}
          emptyMessage={t('PROFILE_MESSAGES_EMPTY')}
          onRetry={() => void profileMessagesPageQuery.refetch()}
        >
          <ProfileMessageList
            items={messageItems}
            isActionPending={isMessageActionPending}
            onDelete={handleDeleteMessage}
            onFavorite={handleFavoriteMessage}
            onReply={handleReplyMessage}
          />
        </RequestState>
        <Pagination
          page={page}
          pageSize={pageSize}
          totalItems={totalItems}
          onPageChange={setPage}
        />
      </div>
    </SocialPageLayout>
  )
}
