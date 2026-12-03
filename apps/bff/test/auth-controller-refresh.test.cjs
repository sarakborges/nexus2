require('reflect-metadata')
const assert = require('node:assert/strict')
const { test } = require('node:test')
const { AuthController } = require('../dist/auth/auth.controller.js')

function createAccessToken(payload) {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url')
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url')
  return header + '.' + body + '.signature'
}

const user = {
  id: 'account-1',
  email: 'person@example.com',
  profiles: [],
  currentProfile: null
}

function createRequest(cookie = 'nexus_refresh=valid-refresh', headers = {}) {
  return {
    method: 'POST',
    protocol: 'http',
    headers: {
      cookie,
      origin: 'http://localhost:5173',
      host: 'localhost:5173',
      'x-forwarded-proto': 'http',
      ...headers
    }
  }
}

function createResponse() {
  return {
    headers: {},
    setHeader(name, value) {
      this.headers[name.toLowerCase()] = value
      return this
    }
  }
}

function createController(post, get = async () => ({ data: { valid: true } })) {
  return new AuthController({ axiosRef: { post, get } })
}

function axiosFailure(status, message) {
  return Object.assign(new Error(message), {
    isAxiosError: true,
    response: {
      status,
      data: { message }
    }
  })
}


test('session status verifies a current access token without loading account information', async () => {
  const expiresAt = Date.now() + 60_000
  const token = createAccessToken({
    type: 'access',
    exp: Math.floor(expiresAt / 1000)
  })
  let upstreamRequest
  const controller = createController(
    async () => {
      throw new Error('Session status must not load account information')
    },
    async (url, config) => {
      upstreamRequest = { url, config }
      return { data: { valid: true } }
    }
  )

  const status = await controller.getSessionStatus(
    createRequest('nexus_access=' + encodeURIComponent(token))
  )

  assert.deepEqual(status, {
    valid: true,
    expiresAt: Math.floor(expiresAt / 1000) * 1000
  })
  assert.ok(upstreamRequest.url.endsWith('/auth/session-status'))
  assert.equal(upstreamRequest.config.headers.Authorization, 'Bearer ' + token)
})

test('session status skips backend verification for missing, malformed and expired tokens', async () => {
  let requestCount = 0
  const controller = createController(
    async () => {
      throw new Error('Session status must not load account information')
    },
    async () => {
      requestCount += 1
      return { data: { valid: true } }
    }
  )
  const expiredToken = createAccessToken({
    type: 'access',
    exp: Math.floor(Date.now() / 1000) - 1
  })
  const wrongTokenType = createAccessToken({
    type: 'refresh',
    exp: Math.floor(Date.now() / 1000) + 60
  })

  for (const cookie of [
    '',
    'nexus_access=invalid',
    'nexus_access=' + encodeURIComponent(expiredToken),
    'nexus_access=' + encodeURIComponent(wrongTokenType)
  ]) {
    assert.deepEqual(await controller.getSessionStatus(createRequest(cookie)), {
      valid: false,
      expiresAt: null
    })
  }

  assert.equal(requestCount, 0)
})

test('session status rejects a token with an invalid signature before account data is loaded', async () => {
  const token = createAccessToken({
    type: 'access',
    exp: Math.floor(Date.now() / 1000) + 60
  })
  let requestCount = 0
  const controller = createController(
    async () => {
      requestCount += 1
      throw new Error('Account data must not be requested')
    },
    async () => {
      throw axiosFailure(401, 'ACCESS_TOKEN_INVALID_OR_EXPIRED')
    }
  )

  assert.deepEqual(
    await controller.getSessionStatus(
      createRequest('nexus_access=' + encodeURIComponent(token))
    ),
    { valid: false, expiresAt: null }
  )
  assert.equal(requestCount, 0)
})

test('refresh rotates cookies and returns the authenticated user', async () => {
  const controller = createController(async () => ({
    data: {
      accessToken: 'rotated-access',
      refreshToken: 'rotated-refresh',
      expiresIn: 900,
      user
    }
  }))
  const response = createResponse()

  const result = await controller.refresh(createRequest(), response)

  assert.deepEqual(result, { user, authenticated: true })
  const cookies = response.headers['set-cookie']
  assert.equal(cookies.length, 2)
  assert.match(cookies[0], /nexus_access=rotated-access/)
  assert.match(cookies[1], /nexus_refresh=rotated-refresh/)
})

test('a rejected refresh token clears cookies and returns 401', async () => {
  const controller = createController(async () => {
    throw axiosFailure(401, 'REFRESH_TOKEN_REVOKED')
  })
  const response = createResponse()

  await assert.rejects(
    controller.refresh(createRequest(), response),
    (error) =>
      error.getStatus?.() === 401 && error.message === 'REFRESH_TOKEN_INVALID'
  )

  const cookies = response.headers['set-cookie']
  assert.equal(cookies.length, 2)
  assert.match(cookies[0], /nexus_access=;.*Max-Age=0/)
  assert.match(cookies[1], /nexus_refresh=;.*Max-Age=0/)
})

test('a transient backend 503 preserves cookies and propagates the upstream error', async () => {
  const controller = createController(async () => {
    throw axiosFailure(503, 'BACKEND_UNAVAILABLE')
  })
  const response = createResponse()

  await assert.rejects(
    controller.refresh(createRequest(), response),
    (error) => error.getStatus?.() === 503
  )

  assert.equal(response.headers['set-cookie'], undefined)
})

test('a backend network failure becomes 502 without clearing cookies', async () => {
  const controller = createController(async () => {
    throw Object.assign(new Error('connection refused'), { isAxiosError: true })
  })
  const response = createResponse()

  await assert.rejects(
    controller.refresh(createRequest(), response),
    (error) =>
      error.getStatus?.() === 502 &&
      error.getResponse?.()?.message === 'BACKEND_UNAVAILABLE'
  )

  assert.equal(response.headers['set-cookie'], undefined)
})

test('a malformed refresh cookie is treated as missing and clears stale cookies', async () => {
  let requestCount = 0
  const controller = createController(async () => {
    requestCount += 1
    return { data: {} }
  })
  const response = createResponse()

  await assert.rejects(
    controller.refresh(createRequest('nexus_refresh=%E0%A4%A'), response),
    (error) =>
      error.getStatus?.() === 401 && error.message === 'REFRESH_TOKEN_MISSING'
  )

  assert.equal(requestCount, 0)
  assert.match(response.headers['set-cookie'][0], /Max-Age=0/)
  assert.match(response.headers['set-cookie'][1], /Max-Age=0/)
})

test('a missing refresh cookie clears stale auth cookies and returns 401', async () => {
  let requestCount = 0
  const controller = createController(async () => {
    requestCount += 1
    return { data: {} }
  })
  const response = createResponse()

  await assert.rejects(
    controller.refresh(createRequest(''), response),
    (error) =>
      error.getStatus?.() === 401 && error.message === 'REFRESH_TOKEN_MISSING'
  )

  assert.equal(requestCount, 0)
  assert.match(response.headers['set-cookie'][0], /Max-Age=0/)
  assert.match(response.headers['set-cookie'][1], /Max-Age=0/)
})

async function assertAuthRouteForwardsServerDerivedClientIp(route) {
  let upstreamRequest
  const controller = createController(async (url, body, config) => {
    upstreamRequest = { url, body, config }
    return {
      data: {
        accessToken: 'access-token',
        refreshToken: 'refresh-token',
        expiresIn: 900,
        user
      }
    }
  })
  const response = createResponse()
  const request = createRequest('', {
    'x-vercel-forwarded-for': '203.0.113.42, 10.0.0.1',
    'x-forwarded-for': '198.51.100.20',
    'x-nexus-client-ip': '192.0.2.55'
  })
  const credentials = { email: 'person@example.com', password: 'correct-horse' }

  const result =
    route === 'sign-in'
      ? await controller.signIn(credentials, request, response)
      : await controller.signUp(credentials, request, response)

  assert.equal(upstreamRequest.url.endsWith('/auth/' + route), true)
  assert.deepEqual(upstreamRequest.body, credentials)
  assert.equal(
    upstreamRequest.config.headers['x-nexus-client-ip'],
    '203.0.113.42'
  )
  assert.deepEqual(result, { user, authenticated: true })
  assert.match(response.headers['set-cookie'][0], /nexus_access=access-token/)
  assert.match(response.headers['set-cookie'][1], /nexus_refresh=refresh-token/)
}

test('sign-in forwards the platform-derived client IP and ignores client-supplied IP metadata', async () => {
  await assertAuthRouteForwardsServerDerivedClientIp('sign-in')
})

test('sign-up forwards the platform-derived client IP and ignores client-supplied IP metadata', async () => {
  await assertAuthRouteForwardsServerDerivedClientIp('sign-up')
})
