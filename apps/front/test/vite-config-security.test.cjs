const assert = require('node:assert/strict')
const { EventEmitter } = require('node:events')
const path = require('node:path')
const { test } = require('node:test')

async function loadConfig(mode) {
  // Node's native ESM loader does not execute .ts files in this workspace.
  // Use Vite's own loader so the test exercises the same config compilation
  // path used by the development server.
  const { loadConfigFromFile } = await import('vite')
  const configPath = path.resolve(__dirname, '../vite.config.ts')
  const loaded = await loadConfigFromFile(
    { command: 'serve', mode },
    configPath,
    path.dirname(configPath),
    'silent'
  )

  assert.ok(loaded, `Vite did not load the config for mode "${mode}"`)
  return loaded.config
}

function getOriginGuard(config) {
  const plugin = config.plugins
    .flat(Infinity)
    .find(candidate => candidate?.name === 'nexus-local-production-bff-origin-guard')

  assert.ok(plugin, 'expected the local production-BFF origin guard plugin')
  let middleware
  plugin.configureServer({
    middlewares: {
      use(handler) {
        middleware = handler
      }
    }
  })

  assert.equal(typeof middleware, 'function')
  return middleware
}

function invokeMiddleware(middleware, { method = 'POST', url = '/api/auth/sign-up', origin }) {
  let nextCalled = false
  const headers = {}
  const response = {
    statusCode: 200,
    body: '',
    setHeader(name, value) {
      headers[name.toLowerCase()] = value
      return this
    },
    end(body = '') {
      this.body = body
      return this
    }
  }

  middleware(
    {
      method,
      url,
      headers: origin === undefined ? {} : { origin }
    },
    response,
    () => {
      nextCalled = true
    }
  )

  return { headers, nextCalled, response }
}

test('production-BFF mode allows unsafe requests from the exact local frontend origin', async () => {
  const config = await loadConfig('production-bff')
  const middleware = getOriginGuard(config)
  const result = invokeMiddleware(middleware, { origin: 'http://localhost:5173' })

  assert.equal(result.nextCalled, true)
  assert.equal(result.response.statusCode, 200)
})

test('production-BFF mode rejects foreign and missing origins before proxying mutations', async () => {
  const config = await loadConfig('production-bff')
  const middleware = getOriginGuard(config)

  for (const origin of ['https://attacker.example', undefined]) {
    const result = invokeMiddleware(middleware, { origin })

    assert.equal(result.nextCalled, false)
    assert.equal(result.response.statusCode, 403)
    assert.equal(result.headers['content-type'], 'application/json; charset=utf-8')
    assert.deepEqual(JSON.parse(result.response.body), {
      statusCode: 403,
      message: 'CSRF_ORIGIN_INVALID'
    })
  }
})

test('production-BFF mode leaves safe reads to the BFF origin policy', async () => {
  const config = await loadConfig('production-bff')
  const middleware = getOriginGuard(config)
  const result = invokeMiddleware(middleware, {
    method: 'GET',
    url: '/api/auth/me',
    origin: 'https://attacker.example'
  })

  assert.equal(result.nextCalled, true)
  assert.equal(result.response.statusCode, 200)
})

test('production-BFF proxy rewrites Origin only after the local-origin guard accepts it', async () => {
  const config = await loadConfig('production-bff')
  const proxyOptions = config.server.proxy['/api']
  const proxy = new EventEmitter()
  proxyOptions.configure(proxy)

  const forwardedHeaders = {}
  proxy.emit(
    'proxyReq',
    {
      setHeader(name, value) {
        forwardedHeaders[name.toLowerCase()] = value
      }
    },
    {
      method: 'POST',
      headers: { origin: 'http://localhost:5173' }
    }
  )

  assert.equal(forwardedHeaders.origin, new URL(proxyOptions.target).origin)
})

test('production-BFF proxy does not rewrite a foreign Origin or safe methods', async () => {
  const config = await loadConfig('production-bff')
  const proxyOptions = config.server.proxy['/api']
  const proxy = new EventEmitter()
  proxyOptions.configure(proxy)

  const forwardedHeaders = {}
  const proxyReq = {
    setHeader(name, value) {
      forwardedHeaders[name.toLowerCase()] = value
    }
  }

  proxy.emit('proxyReq', proxyReq, {
    method: 'POST',
    headers: { origin: 'https://attacker.example' }
  })
  proxy.emit('proxyReq', proxyReq, {
    method: 'GET',
    headers: { origin: 'http://localhost:5173' }
  })

  assert.deepEqual(forwardedHeaders, {})
})

test('local BFF mode preserves the browser Host header instead of changing it to port 3001', async () => {
  const config = await loadConfig('development')
  const proxyOptions = config.server.proxy['/api']

  assert.equal(proxyOptions.target, 'http://localhost:3001')
  assert.equal(proxyOptions.changeOrigin, false)
  assert.equal(
    config.plugins.flat(Infinity).some(
      candidate => candidate?.name === 'nexus-local-production-bff-origin-guard'
    ),
    false
  )
})
