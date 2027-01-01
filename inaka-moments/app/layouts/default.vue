<template>
  <div class="flex min-h-screen flex-col bg-inaka-cream font-sans text-inaka-terra">
    <NuxtPwaManifest />
    <a
      href="#contenido"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-inaka-terra focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-inaka-cream"
    >Saltar al contenido</a>
    <OfflineBanner />
    <TheHeader />
    <div
      id="contenido"
      tabindex="-1"
      class="flex-1 outline-none"
    >
      <slot />
    </div>
    <TheFooter />
    <CookieBanner />
  </div>
</template>

<script setup lang="ts">
import { buildLocalBusinessSchema } from '~~/shared/schema'

useCanonical()

// Umami Cloud. El id se lee en runtime: en nuxt.config quedaba fijado al
// construir la imagen Docker, donde la variable no existe, y nunca cargaba.
const umamiId = useRuntimeConfig().public.umamiWebsiteId
if (umamiId) {
  useHead({ script: [{ 'src': 'https://cloud.umami.is/script.js', 'defer': true, 'data-website-id': umamiId }] })
}

const { data: contacto } = useSiteSection('contacto', {
  email: 'nadine.tcae@gmail.com',
  instagram: 'https://www.instagram.com/inaka.moments',
  // Sin teléfono público todavía — se añade aquí en cuanto exista.
  telefono: '',
  horario: {
    disponibilidad: 'Respondemos en menos de 24 horas, todos los días',
    mensaje: 'Ofrecemos la máxima calidad de servicio a nuestros clientes en todo momento.',
  },
})

useJsonLd('local-business', () => {
  // Sin horas de apertura reales que declarar (no hay local físico con
  // horario fijo): mejor omitir openingHoursSpecification que inventar un
  // horario, y "00:00–23:59 todos los días" que Google leía como 24/7 real
  // contradecía directamente "respondemos en menos de 24h" en /contacto.
  return buildLocalBusinessSchema({
    name: 'Inaka Moments',
    url: 'https://inakamoments.com',
    logoUrl: 'https://inakamoments.com/logo.png',
    email: contacto.value.email,
    telephone: contacto.value.telefono || null,
    addressLocality: 'Abrera',
    addressRegion: 'Barcelona',
    addressCountry: 'ES',
    areaServed: [
      'Abrera', 'Martorell', 'Esparreguera', 'Olesa de Montserrat',
      'Sant Andreu de la Barca', 'Sant Esteve Sesrovires', 'Collbató',
      'Baix Llobregat', 'Barcelona',
    ],
    sameAs: [contacto.value.instagram],
  })
})
</script>
