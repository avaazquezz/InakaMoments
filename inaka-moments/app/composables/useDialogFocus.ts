import type { Ref } from 'vue'

/**
 * Comportamiento de teclado de un diálogo modal: al abrir, el foco entra en el
 * diálogo y el tabulador no sale de él; Escape lo cierra; al cerrar, el foco
 * vuelve al elemento que lo abrió. Bloquea también el scroll de la página.
 */
export function useDialogFocus(abierto: Ref<boolean>, dialogo: Ref<HTMLElement | null>, cerrar: () => void) {
  let origen: HTMLElement | null = null

  const enfocables = () => [...(dialogo.value?.querySelectorAll<HTMLElement>(
    'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
  ) ?? [])]

  function onKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      e.preventDefault()
      cerrar()
      return
    }
    if (e.key !== 'Tab') return
    const items = enfocables()
    const primero = items[0]
    const ultimo = items[items.length - 1]
    if (!primero || !ultimo) return
    const dentro = dialogo.value?.contains(document.activeElement)
    if (e.shiftKey && (!dentro || document.activeElement === primero)) {
      e.preventDefault()
      ultimo.focus()
    }
    else if (!e.shiftKey && (!dentro || document.activeElement === ultimo)) {
      e.preventDefault()
      primero.focus()
    }
  }

  function liberar() {
    window.removeEventListener('keydown', onKeydown)
    document.documentElement.style.overflow = ''
  }

  watch(abierto, async (valor) => {
    if (!valor) {
      liberar()
      origen?.focus()
      origen = null
      return
    }
    origen = document.activeElement as HTMLElement | null
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeydown)
    await nextTick()
    enfocables()[0]?.focus()
  })

  onBeforeUnmount(() => {
    if (abierto.value) liberar()
  })
}
