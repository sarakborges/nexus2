export type AccessTokenStatus = {
  valid: boolean
  expiresAt: number | null
}

type AccessTokenPayload = {
  type?: unknown
  exp?: unknown
  nbf?: unknown
}

export function getAccessTokenStatus(
  token: string | null,
  now = Date.now()
): AccessTokenStatus {
  if (!token) {
    return { valid: false, expiresAt: null }
  }

  const payload = token.split('.')[1]
  if (!payload) {
    return { valid: false, expiresAt: null }
  }

  try {
    const decoded = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8')
    ) as AccessTokenPayload

    if (
      decoded.type !== 'access' ||
      typeof decoded.exp !== 'number' ||
      !Number.isSafeInteger(decoded.exp)
    ) {
      return { valid: false, expiresAt: null }
    }

    const expiresAt = decoded.exp * 1000
    const notBefore = typeof decoded.nbf === 'number' ? decoded.nbf * 1000 : null
    const valid =
      Number.isSafeInteger(expiresAt) &&
      expiresAt > now &&
      (notBefore === null || notBefore <= now)

    return {
      valid,
      expiresAt: valid ? expiresAt : null
    }
  } catch {
    return { valid: false, expiresAt: null }
  }
}
