import type {
  AuthMeResponse,
  AuthSession,
  AuthenticatedUser,
  ProfileSettings,
  SignInCredentials,
  SignUpCredentials
} from '@nexus/common'
import axios from 'axios'
import { api } from '../Http/api'
import type { AuthErrorCode } from '@/Types/Auth.type'

export type { AuthErrorCode } from '@/Types/Auth.type'

type AuthErrorOptions = {
  codes?: AuthErrorCode[]
  status?: number
}

export class AuthError extends Error {
  readonly code: AuthErrorCode
  readonly codes: AuthErrorCode[]
  readonly status?: number

  constructor(code: AuthErrorCode, options: AuthErrorOptions = {}) {
    super(code)
    this.name = 'AuthError'
    this.code = code
    this.codes = [...new Set(options.codes?.length ? options.codes : [code])]
    this.status = options.status
  }
}

type AuthResponse = { user: AuthenticatedUser; authenticated: true }
type ApiErrorPayload = {
  code?: unknown
  message?: unknown
}
type AuthAction = 'sign-in' | 'sign-up' | 'refresh' | 'current-profile'
const toSession = (response: AuthMeResponse): AuthSession => ({
  ...response,
  authenticatedAt: Date.now()
})

const SERVER_AUTH_ERROR_CODES: Record<string, AuthErrorCode> = {
  EMAIL_ALREADY_EXISTS: 'EMAIL_ALREADY_EXISTS',
  INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
  AUTH_RATE_LIMIT_EXCEEDED: 'AUTH_RATE_LIMIT_EXCEEDED',
  STORAGE_UNAVAILABLE: 'STORAGE_UNAVAILABLE',
  CRYPTO_UNAVAILABLE: 'CRYPTO_UNAVAILABLE',
  CSRF_ORIGIN_INVALID: 'CSRF_ORIGIN_INVALID',
  ACCOUNT_NOT_FOUND: 'AUTH_ACCOUNT_UNAVAILABLE',
  ACCESS_TOKEN_MISSING: 'AUTH_ACCESS_TOKEN_MISSING',
  ACCESS_TOKEN_INVALID_OR_EXPIRED: 'AUTH_ACCESS_TOKEN_INVALID',
  REFRESH_TOKEN_MISSING: 'AUTH_REFRESH_TOKEN_MISSING',
  REFRESH_TOKEN_INVALID: 'AUTH_REFRESH_TOKEN_INVALID',
  REFRESH_TOKEN_REVOKED: 'AUTH_REFRESH_TOKEN_REVOKED',
  PROFILE_NOT_OWNED: 'AUTH_PROFILE_NOT_OWNED',
  PROFILE_NOT_FOUND: 'AUTH_PROFILE_NOT_FOUND',
  BACKEND_UNAVAILABLE: 'AUTH_BACKEND_UNAVAILABLE'
}

function normalizeServerCode(
  value: unknown,
  action: AuthAction
): AuthErrorCode | null {
  if (typeof value !== 'string') return null
  const normalized = value.trim()
  if (normalized === 'AUTH_RATE_LIMIT_EXCEEDED') {
    return action === 'sign-up' ? 'AUTH_SIGN_UP_RATE_LIMIT' : 'AUTH_SIGN_IN_RATE_LIMIT'
  }
  return SERVER_AUTH_ERROR_CODES[normalized] ?? null
}

function normalizeValidationMessage(value: unknown): AuthErrorCode {
  if (typeof value !== 'string') return 'AUTH_VALIDATION_FAILED'
  const message = value.trim().toLowerCase()

  if (message === 'email must be an email') return 'AUTH_EMAIL_INVALID'
  if (message === 'email must be shorter than or equal to 254 characters') {
    return 'AUTH_EMAIL_TOO_LONG'
  }
  if (message === 'password must be longer than or equal to 1 characters') {
    return 'AUTH_PASSWORD_REQUIRED'
  }
  if (message === 'password must be longer than or equal to 8 characters') {
    return 'AUTH_PASSWORD_TOO_SHORT'
  }
  if (message === 'password must be shorter than or equal to 128 characters') {
    return 'AUTH_PASSWORD_TOO_LONG'
  }
  if (message === 'password must be a string') return 'AUTH_PASSWORD_INVALID'
  if (/^property .+ should not exist$/.test(message)) {
    return 'AUTH_FIELD_NOT_ALLOWED'
  }
  if (/unexpected end of json|unexpected token|invalid json|malformed json/.test(message)) {
    return 'AUTH_MALFORMED_REQUEST'
  }

  return 'AUTH_VALIDATION_FAILED'
}

function createAuthError(
  code: AuthErrorCode,
  status?: number,
  codes: AuthErrorCode[] = [code]
): AuthError {
  return new AuthError(code, { status, codes })
}

function toHttpAuthError(
  status: number,
  payload: ApiErrorPayload | undefined,
  action: AuthAction
): AuthError {
  const serverCode = normalizeServerCode(payload?.code, action) ??
    normalizeServerCode(payload?.message, action)

  if (serverCode) return createAuthError(serverCode, status)

  if (Array.isArray(payload?.message)) {
    const validationCodes = payload.message.map(normalizeValidationMessage)
    return createAuthError(
      validationCodes[0] ?? 'AUTH_VALIDATION_FAILED',
      status,
      validationCodes.length ? validationCodes : ['AUTH_VALIDATION_FAILED']
    )
  }

  switch (status) {
    case 400: {
      const message = typeof payload?.message === 'string'
        ? payload.message.toLowerCase()
        : ''
      return createAuthError(
        /json|unexpected|malformed/.test(message)
          ? 'AUTH_MALFORMED_REQUEST'
          : 'AUTH_VALIDATION_FAILED',
        status
      )
    }
    case 401:
      return createAuthError('AUTH_UNAUTHORIZED', status)
    case 403:
      return createAuthError('AUTH_ACCESS_DENIED', status)
    case 404:
      return createAuthError('AUTH_ENDPOINT_NOT_FOUND', status)
    case 405:
      return createAuthError('AUTH_METHOD_NOT_ALLOWED', status)
    case 408:
    case 504:
      return createAuthError('AUTH_REQUEST_TIMEOUT', status)
    case 409:
      return createAuthError('AUTH_CONFLICT', status)
    case 413:
      return createAuthError('AUTH_REQUEST_TOO_LARGE', status)
    case 415:
      return createAuthError('AUTH_UNSUPPORTED_CONTENT_TYPE', status)
    case 422:
      return createAuthError('AUTH_VALIDATION_FAILED', status)
    case 429:
      return createAuthError(
        action === 'sign-up' ? 'AUTH_SIGN_UP_RATE_LIMIT' : 'AUTH_SIGN_IN_RATE_LIMIT',
        status
      )
    case 502:
      return createAuthError('AUTH_BACKEND_UNAVAILABLE', status)
    case 503:
      return createAuthError('AUTH_SERVICE_UNAVAILABLE', status)
    default:
      if (status >= 500) return createAuthError('AUTH_SERVER_FAILURE', status)
      return createAuthError('AUTH_UNEXPECTED_RESPONSE', status)
  }
}

function toTransportAuthError(error: unknown): AuthError {
  if (axios.isAxiosError(error)) {
    const code = error.code?.toUpperCase()
    if (code === 'ERR_CANCELED' || error.name === 'CanceledError') {
      return createAuthError('AUTH_REQUEST_ABORTED')
    }
    if (code === 'ECONNABORTED' || code === 'ETIMEDOUT') {
      return createAuthError('AUTH_REQUEST_TIMEOUT')
    }
    return createAuthError('AUTH_NETWORK_FAILURE')
  }

  if (error instanceof Error && error.name === 'AbortError') {
    return createAuthError('AUTH_REQUEST_ABORTED')
  }
  return createAuthError('AUTH_CLIENT_FAILURE')
}

function toAuthError(error: unknown, action: AuthAction): AuthError {
  if (error instanceof AuthError) return error

  if (axios.isAxiosError(error)) {
    const status = error.response?.status
    if (typeof status === 'number') {
      return toHttpAuthError(
        status,
        error.response?.data as ApiErrorPayload | undefined,
        action
      )
    }
    return toTransportAuthError(error)
  }

  return toTransportAuthError(error)
}

export function getAuthErrorCodes(error: unknown): AuthErrorCode[] {
  return error instanceof AuthError ? error.codes : ['AUTH_CLIENT_FAILURE']
}

const PROFILE_ACTIVITY_TYPES = new Set([
  'friend_connected',
  'profile_post',
  'community_created',
  'community_membership'
])

function isProfileSettings(value: unknown): value is ProfileSettings {
  if (typeof value !== 'object' || value === null) return false
  const settings = value as Record<string, unknown>
  const isActivityList = (items: unknown): boolean =>
    Array.isArray(items) &&
    items.every(item => typeof item === 'string' && PROFILE_ACTIVITY_TYPES.has(item))

  return (
    (settings.messageAudience === 'friends' || settings.messageAudience === 'everyone') &&
    isActivityList(settings.publishActivityTypes) &&
    isActivityList(settings.showFriendActivityTypes)
  )
}

function isAuthMeResponse(value: unknown): value is AuthMeResponse {
  if (typeof value !== 'object' || value === null) return false
  const response = value as Record<string, unknown>
  const cursor = response.activityCursor
  const currentProfile = response.currentProfile
  const currentProfileSettings = response.currentProfileSettings
  const validProfileSettings = currentProfileSettings === null || isProfileSettings(currentProfileSettings)
  const validProfile = currentProfile === null ||
    (typeof currentProfile === 'object' && currentProfile !== null &&
      typeof (currentProfile as Record<string, unknown>).id === 'string')
  const validCursor = cursor === null ||
    (typeof cursor === 'object' && cursor !== null &&
      typeof (cursor as Record<string, unknown>).id === 'string' &&
      Number.isFinite((cursor as Record<string, unknown>).updatedAt))
  return (
    isAuthenticatedUser(response.user) &&
    validProfile &&
    Object.prototype.hasOwnProperty.call(response, 'currentProfileSettings') &&
    validProfileSettings &&
    Array.isArray(response.suggestedCommunities) &&
    Array.isArray(response.activities) &&
    validCursor &&
    typeof response.hasMoreActivities === 'boolean'
  )
}

function isAuthenticatedUser(value: unknown): value is AuthenticatedUser {
  if (typeof value !== 'object' || value === null) return false
  const user = value as Record<string, unknown>
  return (
    typeof user.id === 'string' &&
    typeof user.email === 'string' &&
    Array.isArray(user.profiles) &&
    user.profiles.every((profileId) => typeof profileId === 'string') &&
    (typeof user.currentProfile === 'string' || user.currentProfile === null)
  )
}

export async function signInUser(
  credentials: SignInCredentials
): Promise<AuthenticatedUser> {
  try {
    const { data } = await api.post<AuthResponse>('/auth/sign-in', {
      ...credentials,
      email: credentials.email.trim()
    })
    return data.user
  } catch (error) {
    throw toAuthError(error, 'sign-in')
  }
}

export async function signUpUser(
  credentials: SignUpCredentials
): Promise<AuthenticatedUser> {
  try {
    const { data } = await api.post<AuthResponse>('/auth/sign-up', {
      ...credentials,
      email: credentials.email.trim()
    })
    return data.user
  } catch (error) {
    throw toAuthError(error, 'sign-up')
  }
}

export async function getCurrentAuthSession(): Promise<AuthSession | null> {
  try {
    const { data } = await api.get<unknown>('/auth/me')
    return isAuthMeResponse(data) ? toSession(data) : null
  } catch (error) {
    if (
      axios.isAxiosError(error) &&
      [401, 403].includes(error.response?.status ?? 0)
    )
      return null
    throw error
  }
}

export async function refreshAuthSession(): Promise<AuthenticatedUser> {
  try {
    const { data } = await api.post<AuthResponse>('/auth/refresh')
    return data.user
  } catch (error) {
    throw toAuthError(error, 'refresh')
  }
}

export async function setCurrentProfile(
  profileId: string
): Promise<AuthenticatedUser> {
  try {
    const { data } = await api.post<{ user: AuthenticatedUser }>(
      '/auth/current-profile',
      { profileId }
    )
    return data.user
  } catch (error) {
    throw toAuthError(error, 'current-profile')
  }
}

export async function deleteCurrentAccount(): Promise<void> {
  await api.delete('/auth/account')
}
export async function signOutUser(): Promise<void> {
  try {
    await api.post('/auth/sign-out')
  } catch {
    /* Session cookies are cleared by the BFF even when the API is unavailable. */
  }
}
