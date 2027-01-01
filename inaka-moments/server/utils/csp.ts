/**
 * Content-Security-Policy de la web. Se construye con la configuración de
 * runtime porque la imagen Docker se compila sin conocer la URL de Supabase
 * ni el DSN de Sentry.
 *
 * `script-src` lleva 'unsafe-inline' porque Nuxt inyecta su estado en scripts
 * en línea: aun así, la política impide cargar código de otros dominios,
 * enviar datos fuera y que otra web nos meta en un iframe.
 */
export function buildCsp(opts: { supabaseUrl?: string, sentryDsn?: string }): string {
  const origin = (url?: string) => {
    try {
      return url ? new URL(url).origin : ''
    }
    catch {
      return ''
    }
  }
  const supabase = origin(opts.supabaseUrl)
  const sentry = origin(opts.sentryDsn)
  const list = (...v: string[]) => v.filter(Boolean).join(' ')

  return [
    `default-src 'self'`,
    `script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://cloud.umami.is`,
    `style-src 'self' 'unsafe-inline'`,
    `img-src ${list(`'self'`, 'data:', 'blob:', supabase)}`,
    `font-src 'self' data:`,
    // Umami Cloud sirve el script desde un dominio y recibe los datos en otro.
    `connect-src ${list(`'self'`, supabase, supabase.replace(/^http/, 'ws'), sentry, 'https://api.emailjs.com', 'https://*.umami.is', 'https://*.umami.dev')}`,
    `frame-src https://challenges.cloudflare.com https://www.google.com`,
    `worker-src 'self' blob:`,
    `manifest-src 'self'`,
    `object-src 'none'`,
    `base-uri 'self'`,
    `form-action 'self'`,
    `frame-ancestors 'none'`,
  ].join('; ')
}
