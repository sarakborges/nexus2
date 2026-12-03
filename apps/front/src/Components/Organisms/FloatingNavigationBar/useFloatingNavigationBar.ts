import type {
  NavigationPanel,
  OpenPanel,
  UseFloatingNavigationBarOptions,
  UseFloatingNavigationBarResult
} from './useFloatingNavigationBar.types'
import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'

import { ROUTES } from '@/Constants/routes'
import {
  useDeleteAccountMutation,
  useSignOutMutation
} from '@/Hooks/Auth'
import { useAuthSessionState } from '@/Hooks/Auth'
import { useTranslations } from '@/Hooks/Language'
import { useToastStore } from '@/Stores/Toast.store'

export function useFloatingNavigationBar({
  onOpenSettings
}: UseFloatingNavigationBarOptions): UseFloatingNavigationBarResult {
  const { t } = useTranslations()
  const navigate = useNavigate()
  const location = useLocation()
  const navigationRef = useRef<HTMLDivElement>(null)
  const [openPanel, setOpenPanel] = useState<OpenPanel>(null)
  const [isDeleteAccountConfirmationOpen, setIsDeleteAccountConfirmationOpen] =
    useState(false)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(max-width: 680px)').matches
  )
  const activePanel =
    openPanel?.pathname === location.pathname ? openPanel.panel : null
  const session = useAuthSessionState((state) => state.session)
  const showToast = useToastStore((state) => state.showToast)
  const hasProfiles = (session?.user.profiles.length ?? 0) > 0
  const currentProfile = session?.currentProfile ?? undefined
  const profileRoute = currentProfile
    ? ROUTES.profile + '/' + currentProfile.url
    : null
  const messagesRoute = currentProfile
    ? ROUTES.profile + '/' + currentProfile.url + '/messages'
    : null
  const communitiesRoute = currentProfile
    ? ROUTES.profile + '/' + currentProfile.url + '/communities'
    : null
  const editProfileRoute = currentProfile
    ? ROUTES.profile + '/' + currentProfile.url + '/edit'
    : null

  const closePanels = () => setOpenPanel(null)

  const togglePanel = (panel: NavigationPanel) => {
    setOpenPanel((current) =>
      current?.pathname === location.pathname && current.panel === panel
        ? null
        : { panel, pathname: location.pathname }
    )
  }

  const signOutMutation = useSignOutMutation()
  const deleteAccountMutation = useDeleteAccountMutation()

  useEffect(() => {
    const root = document.documentElement
    root.classList.add('has-global-navigation')
    root.classList.toggle('global-navigation-collapsed', isSidebarCollapsed)
    return () => {
      root.classList.remove(
        'has-global-navigation',
        'global-navigation-collapsed'
      )
    }
  }, [isSidebarCollapsed])

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target
      if (
        !(target instanceof Node) ||
        !navigationRef.current?.contains(target)
      ) {
        setOpenPanel(null)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenPanel(null)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const handleOpenSettings = () => {
    closePanels()
    onOpenSettings()
  }

  const requestDeleteAccount = () => {
    closePanels()
    setIsDeleteAccountConfirmationOpen(true)
  }

  const cancelDeleteAccount = () => {
    if (!deleteAccountMutation.isPending)
      setIsDeleteAccountConfirmationOpen(false)
  }

  const confirmDeleteAccount = () => {
    if (deleteAccountMutation.isPending) return
    deleteAccountMutation.mutate(undefined, {
      onSuccess: () => {
        setIsDeleteAccountConfirmationOpen(false)
        showToast(t('ACCOUNT_DELETE_SUCCESS'))
        navigate(ROUTES.signIn, { replace: true })
      },
      onError: () => showToast(t('ACCOUNT_DELETE_ERROR'), 'error')
    })
  }

  const handleSignOut = () => {
    closePanels()
    signOutMutation.mutate(undefined, {
      onSuccess: () => navigate(ROUTES.signIn, { replace: true })
    })
  }

  return {
    isAuthenticated: Boolean(session),
    navigationRef,
    activePanel,
    pathname: location.pathname,
    currentProfile,
    profileRoute,
    messagesRoute,
    communitiesRoute,
    editProfileRoute,
    isSidebarCollapsed,
    closePanels,
    closeNavigationAfterNavigate: () => {
      closePanels()
      if (window.matchMedia('(max-width: 680px)').matches) {
        setIsSidebarCollapsed(true)
      }
    },
    collapseSidebar: () => setIsSidebarCollapsed(true),
    toggleSidebar: () => setIsSidebarCollapsed((value) => !value),
    togglePanel,
    hasProfiles,
    isSigningOut: signOutMutation.isPending,
    isDeletingAccount: deleteAccountMutation.isPending,
    isDeleteAccountConfirmationOpen,
    handleOpenSettings,
    handleSignOut,
    requestDeleteAccount,
    cancelDeleteAccount,
    confirmDeleteAccount
  }
}
