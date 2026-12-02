const assert = require('node:assert/strict')
const path = require('node:path')
const fs = require('node:fs')
const Module = require('node:module')
const { test } = require('node:test')
const ts = require('typescript')

function loadAuthService(api) {
  const filename = path.resolve(__dirname, '../src/Services/Auth/auth.service.ts')
  const source = fs.readFileSync(filename, 'utf8')
  const compiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true
    },
    reportDiagnostics: true
  })
  const errors = (compiled.diagnostics ?? []).filter(
    diagnostic => diagnostic.category === ts.DiagnosticCategory.Error
  )
  assert.deepEqual(errors, [], 'Auth service should transpile without diagnostics')

  const loaded = new Module(filename, module)
  loaded.filename = filename
  loaded.paths = Module._nodeModulePaths(path.dirname(filename))
  const originalLoad = Module._load
  Module._load = function (request, parent, isMain) {
    if (request === '../Http/api') return { api }
    if (request === 'axios') {
      return { isAxiosError: error => Boolean(error?.isAxiosError) }
    }
    return originalLoad.call(this, request, parent, isMain)
  }

  try {
    loaded._compile(compiled.outputText, filename)
  } finally {
    Module._load = originalLoad
  }
  return loaded.exports
}

function axiosError({ status, code, message, name = 'AxiosError' } = {}) {
  const error = Object.assign(new Error(
    typeof message === 'string' ? message : 'Request failed'
  ), {
    isAxiosError: true,
    name,
    code
  })
  if (status !== undefined) {
    error.response = {
      status,
      data: message === undefined ? {} : { message }
    }
  }
  return error
}

async function assertAuthError(action, error, expectedCode, expectedCodes = [expectedCode]) {
  const auth = loadAuthService({
    async post() { throw error }
  })
  const credentials = { email: 'person@example.com', password: 'secure-password' }
  const operation = action === 'sign-up'
    ? auth.signUpUser(credentials)
    : action === 'refresh'
      ? auth.refreshAuthSession()
      : action === 'current-profile'
        ? auth.setCurrentProfile('profile-1')
        : auth.signInUser(credentials)

  await assert.rejects(
    operation,
    received => {
      assert.ok(received instanceof auth.AuthError)
      assert.equal(received.code, expectedCode)
      assert.deepEqual(received.codes, expectedCodes)
      return true
    }
  )
}

test('preserves explicit business errors from the backend', async () => {
  await assertAuthError('sign-in', axiosError({
    status: 401,
    message: 'INVALID_CREDENTIALS'
  }), 'INVALID_CREDENTIALS')
  await assertAuthError('sign-up', axiosError({
    status: 409,
    message: 'EMAIL_ALREADY_EXISTS'
  }), 'EMAIL_ALREADY_EXISTS')
  await assertAuthError('sign-in', axiosError({
    status: 429,
    message: 'AUTH_RATE_LIMIT_EXCEEDED'
  }), 'AUTH_SIGN_IN_RATE_LIMIT')
  await assertAuthError('sign-up', axiosError({
    status: 429,
    message: 'AUTH_RATE_LIMIT_EXCEEDED'
  }), 'AUTH_SIGN_UP_RATE_LIMIT')
  await assertAuthError('sign-in', axiosError({
    status: 403,
    message: 'CSRF_ORIGIN_INVALID'
  }), 'CSRF_ORIGIN_INVALID')
  await assertAuthError('sign-in', axiosError({
    status: 401,
    message: 'ACCOUNT_NOT_FOUND'
  }), 'AUTH_ACCOUNT_UNAVAILABLE')
  await assertAuthError('sign-up', axiosError({
    status: 502,
    message: 'BACKEND_UNAVAILABLE'
  }), 'AUTH_BACKEND_UNAVAILABLE')
  await assertAuthError('current-profile', axiosError({
    status: 403,
    message: 'PROFILE_NOT_OWNED'
  }), 'AUTH_PROFILE_NOT_OWNED')
  await assertAuthError('current-profile', axiosError({
    status: 404,
    message: 'PROFILE_NOT_FOUND'
  }), 'AUTH_PROFILE_NOT_FOUND')
})

test('maps each email and password validation failure to its own code', async () => {
  const cases = [
    ['email must be an email', 'AUTH_EMAIL_INVALID'],
    ['email must be shorter than or equal to 254 characters', 'AUTH_EMAIL_TOO_LONG'],
    ['password must be longer than or equal to 1 characters', 'AUTH_PASSWORD_REQUIRED'],
    ['password must be longer than or equal to 8 characters', 'AUTH_PASSWORD_TOO_SHORT'],
    ['password must be shorter than or equal to 128 characters', 'AUTH_PASSWORD_TOO_LONG'],
    ['password must be a string', 'AUTH_PASSWORD_INVALID'],
    ['property unexpected should not exist', 'AUTH_FIELD_NOT_ALLOWED']
  ]

  for (const [message, code] of cases) {
    await assertAuthError('sign-up', axiosError({
      status: 400,
      message: [message]
    }), code)
  }
})

test('preserves every field validation failure when the backend returns several', async () => {
  await assertAuthError('sign-up', axiosError({
    status: 400,
    message: [
      'email must be an email',
      'password must be longer than or equal to 8 characters'
    ]
  }), 'AUTH_EMAIL_INVALID', [
    'AUTH_EMAIL_INVALID',
    'AUTH_PASSWORD_TOO_SHORT'
  ])
})

test('uses a distinct validation fallback for unknown DTO constraints', async () => {
  await assertAuthError('sign-up', axiosError({
    status: 400,
    message: ['request payload failed a new validation rule']
  }), 'AUTH_VALIDATION_FAILED')
})

test('maps HTTP failures to distinct outcomes instead of one generic message', async () => {
  const cases = [
    [400, 'Invalid request', 'AUTH_VALIDATION_FAILED'],
    [400, 'Unexpected end of JSON input', 'AUTH_MALFORMED_REQUEST'],
    [401, 'Unauthorized', 'AUTH_UNAUTHORIZED'],
    [403, 'Forbidden', 'AUTH_ACCESS_DENIED'],
    [404, 'Not Found', 'AUTH_ENDPOINT_NOT_FOUND'],
    [405, 'Method Not Allowed', 'AUTH_METHOD_NOT_ALLOWED'],
    [408, 'Request Timeout', 'AUTH_REQUEST_TIMEOUT'],
    [409, 'Conflict', 'AUTH_CONFLICT'],
    [413, 'Payload Too Large', 'AUTH_REQUEST_TOO_LARGE'],
    [415, 'Unsupported Media Type', 'AUTH_UNSUPPORTED_CONTENT_TYPE'],
    [422, 'Unprocessable Entity', 'AUTH_VALIDATION_FAILED'],
    [429, 'Too Many Requests', 'AUTH_SIGN_IN_RATE_LIMIT'],
    [500, 'Internal Server Error', 'AUTH_SERVER_FAILURE'],
    [502, 'Bad Gateway', 'AUTH_BACKEND_UNAVAILABLE'],
    [503, 'Service Unavailable', 'AUTH_SERVICE_UNAVAILABLE'],
    [504, 'Gateway Timeout', 'AUTH_REQUEST_TIMEOUT']
  ]

  for (const [status, message, expected] of cases) {
    await assertAuthError('sign-in', axiosError({ status, message }), expected)
  }
})

test('maps access and refresh token failures to dedicated session outcomes', async () => {
  await assertAuthError('current-profile', axiosError({ status: 401, message: 'ACCESS_TOKEN_MISSING' }), 'AUTH_ACCESS_TOKEN_MISSING')
  await assertAuthError('current-profile', axiosError({ status: 401, message: 'ACCESS_TOKEN_INVALID_OR_EXPIRED' }), 'AUTH_ACCESS_TOKEN_INVALID')
  await assertAuthError('refresh', axiosError({ status: 401, message: 'REFRESH_TOKEN_MISSING' }), 'AUTH_REFRESH_TOKEN_MISSING')
  await assertAuthError('refresh', axiosError({ status: 401, message: 'REFRESH_TOKEN_INVALID' }), 'AUTH_REFRESH_TOKEN_INVALID')
  await assertAuthError('refresh', axiosError({ status: 401, message: 'REFRESH_TOKEN_REVOKED' }), 'AUTH_REFRESH_TOKEN_REVOKED')
})

test('maps transport timeouts, aborted requests and network failures separately', async () => {
  await assertAuthError('sign-in', axiosError({ code: 'ECONNABORTED' }), 'AUTH_REQUEST_TIMEOUT')
  await assertAuthError('sign-in', axiosError({ code: 'ETIMEDOUT' }), 'AUTH_REQUEST_TIMEOUT')
  await assertAuthError('sign-in', axiosError({
    code: 'ERR_CANCELED',
    name: 'CanceledError'
  }), 'AUTH_REQUEST_ABORTED')
  await assertAuthError('sign-in', axiosError({ code: 'ERR_NETWORK' }), 'AUTH_NETWORK_FAILURE')
})

test('normalizes browser abort and unexpected client errors separately', async () => {
  await assertAuthError('sign-up', Object.assign(new Error('Aborted'), {
    name: 'AbortError'
  }), 'AUTH_REQUEST_ABORTED')
  await assertAuthError('sign-up', new TypeError('Unexpected client failure'), 'AUTH_CLIENT_FAILURE')
})

test('sign-in and sign-up trim whitespace around the submitted email', async () => {
  const requests = []
  const user = { id: 'account-1', email: 'person@example.com', profiles: [], currentProfile: null }
  const auth = loadAuthService({
    async post(path, body) {
      requests.push({ path, body })
      return { data: { user, authenticated: true } }
    }
  })

  await auth.signInUser({ email: '  person@example.com  ', password: 'secure-password' })
  await auth.signUpUser({ email: '  person@example.com  ', password: 'secure-password' })

  assert.deepEqual(requests.map(request => request.body.email), [
    'person@example.com',
    'person@example.com'
  ])
  assert.deepEqual(requests.map(request => request.path), [
    '/auth/sign-in',
    '/auth/sign-up'
  ])
})
