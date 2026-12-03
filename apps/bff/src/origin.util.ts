import { ForbiddenException } from '@nestjs/common'
import type { Request } from 'express'

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS'])

function configuredFrontendOrigins(): Set<string> {
  const values = [process.env.FRONTEND_ORIGINS, process.env.FRONTEND_ORIGIN]
    .filter((value): value is string => typeof value === 'string')
    .flatMap((value) => value.split(','))
  const origins = new Set<string>()

  for (const value of values) {
    try {
      const parsed = new URL(value.trim())
      if (
        ['http:', 'https:'].includes(parsed.protocol) &&
        parsed.username.length === 0 &&
        parsed.password.length === 0
      )
        origins.add(parsed.origin)
    } catch {
      // Invalid configured origins are not allow-list entries.
    }
  }

  return origins
}

export function getAllowedFrontendOrigins(): string[] {
  const configured = configuredFrontendOrigins()
  return configured.size > 0 ? [...configured] : ['http://localhost:5173']
}

/**
 * SameSite=Lax does not block requests from a different origin on the same
 * site. Validate Origin for every unsafe browser-facing BFF request so a
 * sibling subdomain cannot submit cookie-authenticated form requests.
 */
export function assertSameOrigin(request: Request): void {
  if (SAFE_METHODS.has(request.method.toUpperCase())) return

  const suppliedOrigin = request.headers.origin
  if (typeof suppliedOrigin !== 'string') {
    throw new ForbiddenException('CSRF_ORIGIN_INVALID')
  }

  let origin: URL
  try {
    origin = new URL(suppliedOrigin)
  } catch {
    throw new ForbiddenException('CSRF_ORIGIN_INVALID')
  }

  if (
    origin.origin === 'null' ||
    !['http:', 'https:'].includes(origin.protocol) ||
    origin.username.length > 0 ||
    origin.password.length > 0
  ) {
    throw new ForbiddenException('CSRF_ORIGIN_INVALID')
  }

  if (configuredFrontendOrigins().has(origin.origin)) return

  const host = request.headers.host
  const forwardedProtocol = request.headers['x-forwarded-proto']
  const protocol =
    (Array.isArray(forwardedProtocol)
      ? forwardedProtocol[0]
      : forwardedProtocol
    )
      ?.split(',')[0]
      ?.trim() || request.protocol

  if (!host || !['http', 'https'].includes(protocol)) {
    throw new ForbiddenException('CSRF_ORIGIN_INVALID')
  }

  let requestOrigin: string
  try {
    requestOrigin = new URL(`${protocol}://${host}`).origin
  } catch {
    throw new ForbiddenException('CSRF_ORIGIN_INVALID')
  }

  if (requestOrigin !== origin.origin) {
    throw new ForbiddenException('CSRF_ORIGIN_INVALID')
  }
}
