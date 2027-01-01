import { PUBLIC_SITE_SECTIONS, toPublicSiteContent, type SiteContentMap } from '~~/shared/siteContent'

/**
 * GET /api/site-content — textos y reglas públicas de la web.
 *
 * Pasa por el servidor (y no por la anon key) porque `settings` mezcla reglas
 * públicas con datos internos: RLS filtra filas, no claves dentro de un jsonb.
 */
export default defineEventHandler(async (event): Promise<SiteContentMap> => {
  const { data, error } = await useSupabaseAdmin(event)
    .from('site_content')
    .select('section, data')
    .in('section', [...PUBLIC_SITE_SECTIONS])

  if (error) {
    console.error('[site-content] error leyendo:', error)
    throw createError({ statusCode: 500, statusMessage: 'Internal Server Error', message: 'No se ha podido cargar el contenido.' })
  }
  return toPublicSiteContent(data ?? [])
})
