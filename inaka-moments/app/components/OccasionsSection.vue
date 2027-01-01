<template>
  <section
    v-if="ocasiones.length"
    class="bg-white py-16 sm:py-20"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        title="¿Qué celebras?"
        subtitle="Cada ocasión tiene sus ideas, sus productos recomendados y su precio orientativo."
      />
      <ul class="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <li
          v-for="oc in ocasiones"
          :key="oc.slug"
        >
          <NuxtLink
            :to="`/ocasiones/${oc.slug}`"
            class="group flex h-full items-center gap-3 rounded-2xl bg-inaka-cream p-3 outline-none ring-1 ring-inaka-nude transition-colors hover:bg-inaka-nude/50 focus-visible:ring-2 focus-visible:ring-inaka-gold sm:p-4"
          >
            <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-inaka-nude/70 text-inaka-terra sm:h-11 sm:w-11">
              <Icon
                :name="icon(oc.event_type)"
                class="h-5 w-5"
                aria-hidden="true"
              />
            </span>
            <span class="min-w-0 text-sm font-semibold text-inaka-ink sm:text-base">
              {{ EVENT_TYPE_LABELS[oc.event_type] ?? oc.title }}
            </span>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
const { data: ocasiones } = useOccasions()

const ICONS: Record<string, string> = {
  cumpleanos: 'lucide:cake', baby_shower: 'lucide:baby', bautizo: 'lucide:church', comunion: 'lucide:sparkles',
  graduacion: 'lucide:graduation-cap', despedida: 'lucide:martini', jubilacion: 'lucide:sunrise', corporativo: 'lucide:building-2',
  boda: 'lucide:gem', otro: 'lucide:lightbulb',
}
const icon = (t: string) => ICONS[t] ?? 'lucide:party-popper'
</script>
