<template>
  <!-- Se autooculta: sin testimonios publicados no se renderiza nada. -->
  <section
    v-if="destacados.length"
    class="bg-inaka-nude/40 py-16 sm:py-24"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        title="Lo que dicen quienes ya celebraron"
        :link-to="testimonios.length > 3 ? '/resenas' : undefined"
        link-label="Ver todas las reseñas"
      />

      <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <figure
          v-for="t in destacados"
          :key="t.id"
          class="flex flex-col rounded-2xl bg-white p-7 shadow-card"
        >
          <div
            v-if="t.rating"
            class="mb-3 flex gap-0.5"
            role="img"
            :aria-label="`${t.rating} de 5 estrellas`"
          >
            <span
              v-for="s in 5"
              :key="s"
              class="text-lg leading-none"
              :class="s <= (t.rating ?? 0) ? 'text-inaka-gold' : 'text-inaka-nude'"
              aria-hidden="true"
            >★</span>
          </div>
          <blockquote class="flex-1 leading-relaxed text-inaka-ink/80">
            «{{ t.quote }}»
          </blockquote>
          <figcaption class="mt-5 flex items-center gap-3">
            <span class="flex h-9 w-9 items-center justify-center rounded-full bg-inaka-mauve/30 text-sm font-bold text-inaka-terra">
              {{ t.author.charAt(0).toUpperCase() }}
            </span>
            <div>
              <p class="text-sm font-semibold text-inaka-terra">
                {{ t.author }}
              </p>
              <p
                v-if="t.event_type"
                class="text-xs text-inaka-ink/80"
              >
                {{ EVENT_TYPE_LABELS[t.event_type] }}
              </p>
            </div>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { data: testimonios } = useTestimonials()
const destacados = computed(() => testimonios.value.slice(0, 3))
</script>
