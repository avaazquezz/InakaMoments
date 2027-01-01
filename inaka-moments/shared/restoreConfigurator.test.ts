import { describe, expect, it } from 'vitest'
import { restoreConfigurator } from './configurator'

const HOY = '2026-06-01'

describe('restoreConfigurator', () => {
  it('recupera una selección guardada', () => {
    const saved = {
      event_type: 'bautizo', event_date: '2026-09-10', far: true, invitados: '50 – 100', desmontaje: true,
      lines: [{ kind: 'product', id: 'a', qty: 2, tier: 'Pack 2', size: null, options: ['LED'] }],
    }
    expect(restoreConfigurator(JSON.stringify(saved), HOY)).toEqual(saved)
  })

  it('devuelve null con contenido vacío o corrupto', () => {
    expect(restoreConfigurator(null, HOY)).toBeNull()
    expect(restoreConfigurator('{roto', HOY)).toBeNull()
    expect(restoreConfigurator('null', HOY)).toBeNull()
  })

  it('descarta líneas inválidas, limita cantidades y olvida fechas pasadas', () => {
    const res = restoreConfigurator(JSON.stringify({
      event_date: '2026-01-01',
      lines: [
        null,
        { kind: 'otro', id: 'x', qty: 1 },
        { kind: 'pack', id: 'p', qty: 0 },
        { kind: 'pack', id: 'p', qty: 500 },
      ],
    }), HOY)
    expect(res?.event_date).toBe('')
    expect(res?.lines).toEqual([{ kind: 'pack', id: 'p', qty: 99, tier: null, size: null, options: [] }])
  })
})
