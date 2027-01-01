/**
 * Confeti de marca sobre un <canvas>. Se usa al enviar el presupuesto: es el
 * momento que merece celebrarse. Respeta prefers-reduced-motion.
 */
interface Particle { x: number, y: number, vx: number, vy: number, size: number, color: string, rot: number, spin: number, round: boolean, alpha: number, decay: number }

const COLORS = ['#C9A96E', '#C4909A', '#8B3A2A', '#D4BFA0', '#E8D0C8']

export function useConfetti() {
  const canvas = ref<HTMLCanvasElement | null>(null)
  let frame: number | null = null

  function launch() {
    const el = canvas.value
    const ctx = el?.getContext('2d')
    if (!el || !ctx || prefersReducedMotion()) return

    el.width = el.clientWidth
    el.height = el.clientHeight
    const particles: Particle[] = Array.from({ length: 90 }, () => ({
      x: el.width * (0.2 + Math.random() * 0.6),
      y: el.height * 0.45,
      vx: (Math.random() - 0.5) * 7,
      vy: -(Math.random() * 8 + 3),
      size: Math.random() * 7 + 4,
      color: COLORS[Math.floor(Math.random() * COLORS.length)]!,
      rot: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.2,
      round: Math.random() < 0.4,
      alpha: 1,
      decay: Math.random() * 0.008 + 0.007,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, el.width, el.height)
      let alive = false
      for (const p of particles) {
        if (p.alpha <= 0) continue
        alive = true
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.2
        p.vx *= 0.99
        p.rot += p.spin
        p.alpha -= p.decay
        ctx.save()
        ctx.globalAlpha = Math.max(p.alpha, 0)
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.fillStyle = p.color
        if (p.round) {
          ctx.beginPath()
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2)
          ctx.fill()
        }
        else {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2)
        }
        ctx.restore()
      }
      frame = alive ? requestAnimationFrame(draw) : null
    }
    if (frame !== null) cancelAnimationFrame(frame)
    draw()
  }

  onUnmounted(() => {
    if (frame !== null) cancelAnimationFrame(frame)
  })

  return { canvas, launch }
}
