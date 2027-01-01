/**
 * Cabeceras de seguridad. Van en la app (y no solo en Traefik) para que se
 * apliquen igual en cualquier despliegue y se puedan probar en local. En
 * desarrollo no se envía la CSP: Vite necesita websockets y eval.
 */
export default defineEventHandler((event) => {
  setResponseHeaders(event, {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  })
  if (import.meta.dev) return

  const config = useRuntimeConfig(event).public
  setResponseHeader(event, 'Content-Security-Policy', buildCsp({
    supabaseUrl: config.supabase.url,
    sentryDsn: config.sentry.dsn,
  }))
})
