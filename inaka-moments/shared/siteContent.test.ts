import { describe, expect, it } from 'vitest'
import { toPublicSiteContent } from './siteContent'

describe('toPublicSiteContent', () => {
  it('quita los datos internos de settings y conserva las reglas públicas', () => {
    const out = toPublicSiteContent([
      { section: 'settings', data: { km_incluidos: 30, bizum_telefono: '600111222', senal_porcentaje: 50 } },
    ])
    expect(out).toEqual({ settings: { km_incluidos: 30 } })
  })
  it('descarta secciones que la web no conoce', () => {
    expect(toPublicSiteContent([{ section: 'notas_internas', data: { a: 1 } }])).toEqual({})
  })
  it('tolera una sección sin datos', () => {
    expect(toPublicSiteContent([{ section: 'hero', data: null }])).toEqual({ hero: {} })
  })
})
