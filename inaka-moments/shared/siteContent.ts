// ═════════════════════════════════════════════════════════════════════════
// Inaka Moments — qué parte de `site_content` puede salir al navegador
//
// La dueña guarda en la sección `settings` tanto reglas públicas (precio del
// desmontaje, km incluidos…) como datos internos (su teléfono de Bizum). La
// web pública solo debe recibir los primeros.
// ═════════════════════════════════════════════════════════════════════════

export type SiteContentMap = Record<string, Record<string, unknown>>

/** Secciones que pinta la web pública. Lo que no esté aquí no se envía. */
export const PUBLIC_SITE_SECTIONS = ['hero', 'about', 'footer', 'contacto', 'settings'] as const

/** Claves de `settings` que nunca deben llegar al navegador. */
export const PRIVATE_SETTINGS_KEYS = ['bizum_telefono', 'senal_porcentaje'] as const

export function toPublicSiteContent(rows: { section: string, data: unknown }[]): SiteContentMap {
  const out: SiteContentMap = {}
  for (const { section, data } of rows) {
    if (!(PUBLIC_SITE_SECTIONS as readonly string[]).includes(section)) continue
    const entries = Object.entries((data ?? {}) as Record<string, unknown>)
    out[section] = Object.fromEntries(
      section === 'settings'
        ? entries.filter(([k]) => !(PRIVATE_SETTINGS_KEYS as readonly string[]).includes(k))
        : entries,
    )
  }
  return out
}
