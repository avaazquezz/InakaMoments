<template>
  <section class="bg-inaka-cream py-16 sm:py-24">
    <div class="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
      <div>
        <h2 class="text-balance font-display text-3xl font-bold text-inaka-terra sm:text-4xl">
          Vamos donde celebres
        </h2>
        <p class="mt-4 leading-relaxed text-inaka-ink/80">
          Tenemos base en <strong class="font-semibold text-inaka-ink">{{ contacto.ubicacion }}</strong> y nos desplazamos por
          el Baix Llobregat y los alrededores de Barcelona. Los primeros
          <strong class="font-semibold text-inaka-ink">{{ settings.km_incluidos }} km</strong> están incluidos.
        </p>
      </div>
      <div>
        <ul class="flex flex-wrap gap-2">
          <li
            v-for="zona in zonas"
            :key="zona"
            class="rounded-full bg-white px-4 py-2 text-sm font-medium text-inaka-ink ring-1 ring-inaka-nude"
          >
            {{ zona }}
          </li>
        </ul>
        <p class="mt-5 text-sm text-inaka-ink/80">
          ¿Un poco más lejos?
          <NuxtLink
            to="/contacto"
            class="rounded font-semibold text-inaka-terra underline decoration-inaka-gold decoration-2 underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-inaka-gold"
          >Consúltanos sin compromiso</NuxtLink>.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { data: contacto } = useSiteSection('contacto', { ubicacion: 'Abrera, Cataluña, España' })
const { data: settings } = useSiteSection('settings', { km_incluidos: 30 })

const zonas = [
  'Abrera', 'Martorell', 'Esparreguera', 'Olesa de Montserrat',
  'Sant Andreu de la Barca', 'Sant Esteve Sesrovires', 'Collbató', 'Barcelona',
]
</script>
