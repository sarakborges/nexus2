const test = require('node:test')
const assert = require('node:assert/strict')
const { createHmac } = require('node:crypto')
const { AuthService } = require('../dist/api/auth/auth.service.js')

function createAuthHarness({
  failTransaction = false,
  authRateLimitSecret
} = {}) {
  const collections = new Map([
    ['accounts', []],
    ['refresh_tokens', []]
  ])
  const repository = {
    async getAccountById(id) {
      return structuredClone(
        collections.get('accounts').find((account) => account.id === id) ?? null
      )
    },
    async findAccountByEmail(email) {
      return structuredClone(
        collections
          .get('accounts')
          .find((account) => account.email === email) ?? null
      )
    },
    async createAccountWithRefreshToken(change) {
      if (failTransaction) throw new Error('TRANSACTION_FAILED')
      const accounts = collections.get('accounts')
      if (accounts.some((account) => account.email === change.email)) {
        throw new Error('EMAIL_ALREADY_EXISTS')
      }
      accounts.push({
        id: change.accountId,
        email: change.email,
        password: { hash: change.passwordHash, salt: change.passwordSalt },
        profiles: [],
        currentProfile: null
      })
      collections
        .get('refresh_tokens')
        .push(structuredClone(change.refreshToken))
    },
    async issueRefreshToken(record, rotation, now) {
      const tokens = collections.get('refresh_tokens')
      if (rotation) {
        const previous = tokens.find(
          (item) =>
            item.id === rotation.id &&
            item.userId === rotation.userId &&
            item.tokenHash === rotation.tokenHash &&
            item.expiresAt > now
        )
        if (!previous) throw new Error('REFRESH_TOKEN_REVOKED')
        // Match the relational RPC: keep the previous token briefly so
        // another serverless instance can complete the same rotation race.
        previous.expiresAt = Math.min(previous.expiresAt, now + 30_000)
      }
      const next = tokens.filter((item) => item.expiresAt > now)
      next.push(structuredClone(record))
      collections.set('refresh_tokens', next)
    },
    async deleteRefreshTokenByHash(hash) {
      collections.set(
        'refresh_tokens',
        collections
          .get('refresh_tokens')
          .filter((item) => item.tokenHash !== hash)
      )
    },
    async changeAccountProfile(change) {
      const accounts = collections.get('accounts')
      const index = accounts.findIndex(
        (account) => account.id === change.accountId
      )
      if (index < 0) throw new Error('ACCOUNT_NOT_FOUND')
      const account = accounts[index]
      let profiles = [...account.profiles]
      let currentProfile = account.currentProfile

      if (change.action === 'add') {
        if (!profiles.includes(change.profileId))
          profiles.push(change.profileId)
        if (change.makeCurrent || !currentProfile)
          currentProfile = change.profileId
      } else if (change.action === 'select') {
        if (!profiles.includes(change.profileId))
          throw new Error('PROFILE_NOT_OWNED')
        currentProfile = change.profileId
      } else {
        if (!profiles.includes(change.profileId)) return
        profiles = profiles.filter((id) => id !== change.profileId)
        if (currentProfile === change.profileId) {
          currentProfile =
            change.previousCurrentProfileId &&
            profiles.includes(change.previousCurrentProfileId)
              ? change.previousCurrentProfileId
              : (profiles[0] ?? null)
        }
      }

      accounts[index] = { ...account, profiles, currentProfile }
      collections.set('accounts', accounts)
    }
  }
  const signedTokens = new Map()
  let tokenCounter = 0
  const jwt = {
    async signAsync(payload) {
      const token = `test-jwt-${++tokenCounter}`
      signedTokens.set(token, structuredClone(payload))
      return token
    },
    async verifyAsync(token) {
      const payload = signedTokens.get(token)
      if (!payload) throw new Error('INVALID_TEST_TOKEN')
      return structuredClone(payload)
    }
  }
  const config = {
    get(key) {
      return key === 'AUTH_RATE_LIMIT_SECRET' ? authRateLimitSecret : undefined
    },
    getOrThrow(key) {
      return `test-secret-${key}`
    }
  }
  return {
    service: new AuthService(repository, jwt, config),
    collections,
    repository
  }
}

test('sign-up normalizes email and never exposes password material', async () => {
  const { service, collections } = createAuthHarness()
  const result = await service.signUp({
    email: ' Person@Example.com ',
    password: 'a-secure-password'
  })

  assert.equal(result.user.email, 'person@example.com')
  assert.deepEqual(result.user.profiles, [])
  assert.equal(result.user.currentProfile, null)
  assert.equal(Object.hasOwn(result.user, 'password'), false)
  assert.equal(collections.get('accounts').length, 1)
  assert.equal(collections.get('refresh_tokens').length, 1)
})

test('sign-up rejects duplicate emails case-insensitively', async () => {
  const { service } = createAuthHarness()
  await service.signUp({
    email: 'person@example.com',
    password: 'a-secure-password'
  })

  await assert.rejects(
    service.signUp({
      email: ' PERSON@example.com ',
      password: 'another-secure-password'
    }),
    (error) =>
      error.getStatus() === 409 && error.message === 'EMAIL_ALREADY_EXISTS'
  )
})

test('sign-in verifies the password and normalizes the email', async () => {
  const { service } = createAuthHarness()
  await service.signUp({
    email: 'person@example.com',
    password: 'a-secure-password'
  })

  const result = await service.signIn({
    email: ' PERSON@example.com ',
    password: 'a-secure-password'
  })
  assert.equal(result.user.email, 'person@example.com')

  await assert.rejects(
    service.signIn({ email: 'person@example.com', password: 'wrong-password' }),
    (error) =>
      error.getStatus() === 401 && error.message === 'INVALID_CREDENTIALS'
  )
})

test('wrong passwords do not hydrate account memberships or preferences', async () => {
  const { service, repository } = createAuthHarness()
  await service.signUp({
    email: 'deferred-hydration@example.com',
    password: 'a-secure-password'
  })

  const accountReads = []
  const originalLookup = repository.getAccountById
  repository.getAccountById = async (id) => {
    accountReads.push(id)
    return originalLookup(id)
  }

  await assert.rejects(
    service.signIn({
      email: 'deferred-hydration@example.com',
      password: 'wrong-password'
    }),
    (error) =>
      error.getStatus() === 401 && error.message === 'INVALID_CREDENTIALS'
  )
  assert.deepEqual(accountReads, [])

  const signedIn = await service.signIn({
    email: 'deferred-hydration@example.com',
    password: 'a-secure-password'
  })
  assert.deepEqual(accountReads, [signedIn.user.id])
})

test('refresh reads only the account identified by the signed token', async () => {
  const { service, repository } = createAuthHarness()
  const initial = await service.signUp({
    email: 'selective@example.com',
    password: 'a-secure-password'
  })

  const accountIds = []
  const originalLookup = repository.getAccountById
  repository.getAccountById = async (id) => {
    accountIds.push(id)
    return originalLookup(id)
  }

  await service.refresh(initial.refreshToken)

  assert.deepEqual(accountIds, [initial.user.id])
})

test('refresh allows concurrent rotations during the short grace window then rejects replay', async () => {
  const { service, collections } = createAuthHarness()
  const initial = await service.signUp({
    email: 'person@example.com',
    password: 'a-secure-password'
  })
  const originalNow = Date.now
  const now = originalNow()
  Date.now = () => now

  try {
    const firstRotation = await service.refresh(initial.refreshToken)
    const concurrentRotation = await service.refresh(initial.refreshToken)

    assert.notEqual(firstRotation.refreshToken, initial.refreshToken)
    assert.notEqual(concurrentRotation.refreshToken, initial.refreshToken)
    assert.notEqual(firstRotation.refreshToken, concurrentRotation.refreshToken)
    assert.equal(collections.get('refresh_tokens').length, 3)

    Date.now = () => now + 30_001
    await assert.rejects(
      service.refresh(initial.refreshToken),
      (error) =>
        error.getStatus() === 401 && error.message === 'REFRESH_TOKEN_REVOKED'
    )
  } finally {
    Date.now = originalNow
  }
})

test('a user cannot select a profile that is not linked to their account', async () => {
  const { service } = createAuthHarness()
  const { user } = await service.signUp({
    email: 'person@example.com',
    password: 'a-secure-password'
  })
  await service.addProfile(user.id, 'profile-owned')

  await assert.rejects(
    service.updateCurrentProfile(user.id, 'profile-owned-by-someone-else'),
    (error) =>
      error.getStatus() === 403 && error.message === 'PROFILE_NOT_OWNED'
  )
})

test('remove-profile rolls back ownership and restores the previous active profile', async () => {
  const { service } = createAuthHarness()
  const { user } = await service.signUp({
    email: 'person@example.com',
    password: 'a-secure-password'
  })
  await service.addProfile(user.id, 'profile-first')
  await service.updateCurrentProfile(user.id, 'profile-first')
  await service.addProfile(user.id, 'profile-created-during-transaction')
  await service.removeProfile(
    user.id,
    'profile-created-during-transaction',
    'profile-first'
  )

  const updated = await service.getUser(user.id)
  assert.deepEqual(updated.profiles, ['profile-first'])
  assert.equal(updated.currentProfile, 'profile-first')
})

test('concurrent refresh requests from separate callers both complete within the grace window', async () => {
  const { service, collections } = createAuthHarness()
  const initial = await service.signUp({
    email: 'race@example.com',
    password: 'a-secure-password'
  })

  const results = await Promise.allSettled([
    service.refresh(initial.refreshToken),
    service.refresh(initial.refreshToken)
  ])

  assert.equal(
    results.filter((result) => result.status === 'fulfilled').length,
    2
  )
  assert.equal(
    results.filter((result) => result.status === 'rejected').length,
    0
  )
  assert.equal(collections.get('refresh_tokens').length, 3)
})

test('concurrent sign-ups cannot create duplicate normalized emails', async () => {
  const { service, collections } = createAuthHarness()
  const results = await Promise.allSettled([
    service.signUp({
      email: 'same@example.com',
      password: 'a-secure-password'
    }),
    service.signUp({
      email: ' SAME@example.com ',
      password: 'another-secure-password'
    })
  ])

  assert.equal(
    results.filter((result) => result.status === 'fulfilled').length,
    1
  )
  assert.equal(
    results.filter((result) => result.status === 'rejected').length,
    1
  )
  assert.equal(collections.get('accounts').length, 1)
})

test('sign-up does not persist an account when initial refresh-token persistence fails', async () => {
  const { service, collections } = createAuthHarness({ failTransaction: true })

  await assert.rejects(
    service.signUp({
      email: 'atomic@example.com',
      password: 'a-secure-password'
    }),
    /TRANSACTION_FAILED/
  )

  assert.deepEqual(collections.get('accounts'), [])
  assert.deepEqual(collections.get('refresh_tokens'), [])
})

test('sign-in uses the targeted account lookup instead of loading the accounts collection', async () => {
  const { service, repository } = createAuthHarness()
  await service.signUp({
    email: 'targeted@example.com',
    password: 'a-secure-password'
  })

  const lookups = []
  const originalLookup = repository.findAccountByEmail
  repository.findAccountByEmail = async (email) => {
    lookups.push(email)
    return originalLookup(email)
  }

  const result = await service.signIn({
    email: ' TARGETED@example.com ',
    password: 'a-secure-password'
  })

  assert.equal(result.user.email, 'targeted@example.com')
  assert.deepEqual(lookups, ['targeted@example.com'])
})

test('refresh rotation uses the relational atomic token writer instead of a collection update', async () => {
  const { service, repository } = createAuthHarness()
  const initial = await service.signUp({
    email: 'relational-refresh@example.com',
    password: 'a-secure-password'
  })
  const rotations = []
  repository.issueRefreshToken = async (record, rotation, now) => {
    rotations.push({ record, rotation, now })
  }
  const result = await service.refresh(initial.refreshToken)

  assert.notEqual(result.refreshToken, initial.refreshToken)
  assert.equal(rotations.length, 1)
  assert.equal(rotations[0].record.userId, initial.user.id)
  assert.match(rotations[0].record.id, /^[0-9a-f-]{36}$/)
  assert.equal(rotations[0].record.tokenHash.length, 64)
  assert.ok(rotations[0].rotation)
  assert.match(rotations[0].rotation.id, /^[0-9a-f-]{36}$/)
  assert.equal(rotations[0].rotation.userId, initial.user.id)
  assert.equal(rotations[0].rotation.tokenHash.length, 64)
  assert.ok(rotations[0].now > 0)
})

test('sign-out revokes a refresh token by its stored hash without collection updates', async () => {
  const { service, repository } = createAuthHarness()
  const initial = await service.signUp({
    email: 'relational-signout@example.com',
    password: 'a-secure-password'
  })
  let revokedHash
  repository.deleteRefreshTokenByHash = async (hash) => {
    revokedHash = hash
  }
  await service.signOut(initial.refreshToken)

  assert.equal(typeof revokedHash, 'string')
  assert.equal(revokedHash.length, 64)
  assert.notEqual(revokedHash, initial.refreshToken)
})

test('account profile changes use targeted relational writes instead of account collection snapshots', async () => {
  const { service, collections, repository } = createAuthHarness()
  const { user } = await service.signUp({
    email: 'relational-profiles@example.com',
    password: 'a-secure-password'
  })
  const changes = []
  repository.changeAccountProfile = async (change) => {
    changes.push(change)
    const accounts = collections.get('accounts')
    const index = accounts.findIndex(
      (account) => account.id === change.accountId
    )
    if (index < 0) throw new Error('ACCOUNT_NOT_FOUND')
    const account = accounts[index]
    let profiles = [...account.profiles]
    let currentProfile = account.currentProfile
    if (change.action === 'add') {
      if (!profiles.includes(change.profileId)) profiles.push(change.profileId)
      if (change.makeCurrent || !currentProfile)
        currentProfile = change.profileId
    } else if (change.action === 'select') {
      if (!profiles.includes(change.profileId))
        throw new Error('PROFILE_NOT_OWNED')
      currentProfile = change.profileId
    } else {
      if (!profiles.includes(change.profileId)) return
      profiles = profiles.filter((id) => id !== change.profileId)
      if (currentProfile === change.profileId) {
        currentProfile =
          change.previousCurrentProfileId &&
          profiles.includes(change.previousCurrentProfileId)
            ? change.previousCurrentProfileId
            : (profiles[0] ?? null)
      }
    }
    accounts[index] = { ...account, profiles, currentProfile }
    collections.set('accounts', accounts)
  }
  await service.addProfile(user.id, 'profile-1', true)
  await service.addProfile(user.id, 'profile-2')
  const selected = await service.updateCurrentProfile(user.id, 'profile-2')
  await service.removeProfile(user.id, 'profile-2', 'profile-1')
  const finalUser = await service.getUser(user.id)

  assert.deepEqual(selected.profiles, ['profile-1', 'profile-2'])
  assert.equal(selected.currentProfile, 'profile-2')
  assert.deepEqual(finalUser.profiles, ['profile-1'])
  assert.equal(finalUser.currentProfile, 'profile-1')
  assert.deepEqual(
    changes.map((change) => change.action),
    ['add', 'add', 'select', 'remove']
  )
})

test('auth attempts use separate shared fixed-window policies and hashed client identifiers', async () => {
  const { service, repository } = createAuthHarness()
  const requests = []
  let allowed = true
  repository.consumeAuthRateLimit = async (keyHash, windowMs, maxRequests) => {
    requests.push({ keyHash, windowMs, maxRequests })
    return allowed
  }

  await service.assertAuthAttemptAllowed('sign-in', '203.0.113.10')
  await service.assertAuthAttemptAllowed('sign-up', '203.0.113.10')

  assert.equal(requests.length, 2)
  assert.match(requests[0].keyHash, /^[0-9a-f]{64}$/)
  assert.match(requests[1].keyHash, /^[0-9a-f]{64}$/)
  assert.notEqual(requests[0].keyHash, requests[1].keyHash)
  assert.deepEqual(
    requests.map(({ windowMs, maxRequests }) => ({ windowMs, maxRequests })),
    [
      { windowMs: 15 * 60 * 1000, maxRequests: 15 },
      { windowMs: 60 * 60 * 1000, maxRequests: 5 }
    ]
  )

  allowed = false
  await assert.rejects(
    service.assertAuthAttemptAllowed('sign-in', '203.0.113.10'),
    (error) =>
      error.getStatus() === 429 && error.message === 'AUTH_RATE_LIMIT_EXCEEDED'
  )
})

test('empty dedicated rate-limit secrets fall back to the refresh secret', async () => {
  const { service, repository } = createAuthHarness({
    authRateLimitSecret: '   '
  })
  let capturedKey
  repository.consumeAuthRateLimit = async (keyHash) => {
    capturedKey = keyHash
    return true
  }

  await service.assertAuthAttemptAllowed('sign-in', '203.0.113.11')

  const expected = createHmac('sha256', 'test-secret-JWT_REFRESH_SECRET')
    .update('nexus:auth:sign-in:203.0.113.11')
    .digest('hex')
  assert.equal(capturedKey, expected)
})

test('invalid client addresses share a safe fallback bucket', async () => {
  const { service, repository } = createAuthHarness()
  let capturedKey
  repository.consumeAuthRateLimit = async (keyHash) => {
    capturedKey = keyHash
    return true
  }

  await service.assertAuthAttemptAllowed('sign-in', 'not-an-ip')
  const firstKey = capturedKey
  await service.assertAuthAttemptAllowed('sign-in', 'unknown')
  assert.equal(capturedKey, firstKey)
})

test('sign-in fails closed when the account is deleted between credential verification and refresh-token issue', async () => {
  const { service, repository } = createAuthHarness()
  await service.signUp({
    email: 'deleted-during-login@example.com',
    password: 'a-secure-password'
  })

  repository.issueRefreshToken = async () => {
    throw new Error(
      'Supabase relational request failed (404): {"message":"ACCOUNT_NOT_FOUND"}'
    )
  }

  await assert.rejects(
    service.signIn({
      email: 'deleted-during-login@example.com',
      password: 'a-secure-password'
    }),
    (error) =>
      error.getStatus() === 401 && error.message === 'ACCOUNT_NOT_FOUND'
  )
})

test('sign-in performs a dummy password hash when the email does not exist', async () => {
  const { service } = createAuthHarness()
  const salts = []
  service.hashPassword = async (_password, salt) => {
    salts.push(Buffer.from(salt))
    return Buffer.alloc(32)
  }

  await assert.rejects(
    service.signIn({
      email: 'missing@example.com',
      password: 'wrong-password'
    }),
    (error) =>
      error.getStatus() === 401 && error.message === 'INVALID_CREDENTIALS'
  )

  assert.equal(salts.length, 1)
  assert.deepEqual(salts[0], Buffer.alloc(16))
})
