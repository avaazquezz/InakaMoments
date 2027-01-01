/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app/**/*.{vue,js,ts}',
    './nuxt.config.{js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        inaka: {
          'terra': '#8B3A2A',
          'gold': '#C9A96E',
          'mauve': '#C4909A',
          'beige': '#D4BFA0',
          'nude': '#E8D0C8',
          'cream': '#FAFAF8',
          // Variantes para TEXTO sobre fondo claro. Los tonos originales no
          // llegan al contraste mínimo WCAG AA (4,5:1): dorado 2,1 · malva 2,6.
          // Dorado y malva siguen siendo los de marca en fondos, bordes e iconos.
          'ink': '#4A2C24', // cuerpo de texto
          'gold-deep': '#8A6A2F', // 4,8:1 sobre cream
          'mauve-deep': '#9A5B68', // 4,9:1 sobre cream
        },
      },
      boxShadow: {
        // Sombra cálida de marca en vez del gris por defecto.
        card: '0 1px 2px rgb(74 44 36 / 0.04), 0 8px 24px -12px rgb(74 44 36 / 0.18)',
        lift: '0 2px 4px rgb(74 44 36 / 0.05), 0 20px 40px -18px rgb(74 44 36 / 0.28)',
      },
      fontFamily: {
        display: ['Fraunces', 'ui-serif', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      typography: ({ theme }) => ({
        inaka: {
          css: {
            '--tw-prose-body': theme('colors.inaka.ink'),
            '--tw-prose-headings': theme('colors.inaka.terra'),
            '--tw-prose-links': theme('colors.inaka.terra'),
            '--tw-prose-bold': theme('colors.inaka.terra'),
            '--tw-prose-bullets': theme('colors.inaka.gold'),
            '--tw-prose-hr': theme('colors.inaka.beige'),
            '--tw-prose-quotes': theme('colors.inaka.terra'),
            '--tw-prose-quote-borders': theme('colors.inaka.gold'),
            'fontFamily': theme('fontFamily.sans').join(', '),
            'h1, h2, h3': { fontFamily: theme('fontFamily.display').join(', ') },
          },
        },
      }),
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
