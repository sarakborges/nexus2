import react from '@vitejs/plugin-react'
import { URL, fileURLToPath } from 'node:url'
import { defineConfig, loadEnv, type Plugin } from 'vite'

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS'])
const LOCAL_FRONTEND_ORIGIN = 'http://localhost:5173'

function isUnsafeMethod(method?: string): boolean {
  return !SAFE_METHODS.has((method ?? 'GET').toUpperCase())
}

function createLocalProductionBffOriginGuard(): Plugin {
  return {
    name: 'nexus-local-production-bff-origin-guard',
    configureServer(server) {
      // The production BFF must never receive a rewritten Origin from an
      // arbitrary website. Only requests opened through this local frontend
      // are eligible for the trusted-origin rewrite below.
      server.middlewares.use((req, res, next) => {
        const pathname = req.url?.split('?')[0] ?? ''
        if (pathname !== '/api' && !pathname.startsWith('/api/')) return next()
        if (!isUnsafeMethod(req.method)) return next()

        if (req.headers.origin !== LOCAL_FRONTEND_ORIGIN) {
          res.statusCode = 403
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.end(JSON.stringify({
            statusCode: 403,
            message: 'CSRF_ORIGIN_INVALID'
          }))
          return
        }

        next()
      })
    }
  }
}

export default defineConfig(({ mode }) => {
  const appDirectory = fileURLToPath(new URL('.', import.meta.url))
  const env = loadEnv(mode, appDirectory, '')
  const isProductionBff = mode === 'production-bff'
  const defaultProxyTarget =
    isProductionBff
      // Use the verified project domain instead of a generated team alias.
      ? 'https://nexus-hope.vercel.app'
      : 'http://localhost:3001'

  // Shell environment variables take precedence over mode-specific .env files.
  // The fallback to loadEnv keeps support for .env configuration.
  const configuredProxyTarget = (
    process.env.BFF_PROXY_TARGET ??
    env.BFF_PROXY_TARGET
  )?.trim()

  const isLoopbackProxyTarget = (target: string): boolean => {
    try {
      const hostname = new URL(target).hostname.toLowerCase()
      return (
        hostname === 'localhost' ||
        hostname.endsWith('.localhost') ||
        hostname === '127.0.0.1' ||
        hostname === '0.0.0.0' ||
        hostname === '[::1]'
      )
    } catch {
      return false
    }
  }

  const useProductionFallback =
    isProductionBff &&
    configuredProxyTarget !== undefined &&
    isLoopbackProxyTarget(configuredProxyTarget)

  const proxyTarget = useProductionFallback
    ? defaultProxyTarget
    : configuredProxyTarget || defaultProxyTarget

  if (useProductionFallback) {
    console.warn(
      '[vite] Ignoring a loopback BFF_PROXY_TARGET in production-bff mode; using the production BFF.'
    )
  }

  // Browser requests intentionally stay same-origin (localhost:5173). The
  // local BFF keeps that Host header; production-bff mode validates the local
  // Origin and then rewrites it to the upstream BFF origin.
  console.info(`[vite] /api proxy target: ${proxyTarget}`)

  const plugins: Plugin[] = [react()]
  if (isProductionBff) plugins.push(createLocalProductionBffOriginGuard())

  return {
    plugins,
    server: {
      host: '0.0.0.0',
      port: 5173,
      strictPort: true,
      proxy: {
        '/api': {
          target: proxyTarget,
          changeOrigin: isProductionBff,
          secure: true,
          ...(isProductionBff
            ? {
                configure: proxy => {
                  const upstreamOrigin = new URL(proxyTarget).origin
                  proxy.on('proxyReq', (proxyReq, req) => {
                    if (
                      isUnsafeMethod(req.method) &&
                      req.headers.origin === LOCAL_FRONTEND_ORIGIN
                    ) {
                      proxyReq.setHeader('Origin', upstreamOrigin)
                    }
                  })
                }
              }
            : {})
        }
      }
    },
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) }
    }
  }
})
