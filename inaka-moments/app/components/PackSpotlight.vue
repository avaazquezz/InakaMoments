<template>
  <!-- Se autooculta si no hay ningún pack activo. -->
  <section
    v-if="pack"
    class="bg-inaka-nude/40 py-16 sm:py-24"
  >
    <div class="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
      <div class="overflow-hidden rounded-3xl shadow-lift">
        <NuxtImg
          v-if="image"
          :src="image"
          :alt="pack.name"
          loading="lazy"
          width="682"
          height="615"
          sizes="100vw lg:682px"
          class="h-auto w-full"
        />
        <div
          v-else
          class="aspect-[4/3]"
        >
          <ProductImagePlaceholder />
        </div>
      </div>

      <div>
        <h2 class="text-balance font-display text-3xl font-bold text-inaka-terra sm:text-4xl">
          {{ pack.name }}
        </h2>
        <p class="mt-3 leading-relaxed text-inaka-ink/80">
          {{ pack.description }}
        </p>
        <ul class="mt-6 flex flex-col gap-2.5">
          <li
            v-for="item in packIncludes(pack)"
            :key="item"
            class="flex items-start gap-3 text-inaka-ink"
          >
            <Icon
              name="lucide:check"
              class="mt-1 h-4 w-4 shrink-0 text-inaka-terra"
              aria-hidden="true"
            />
            {{ item }}
          </li>
        </ul>
        <div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <p
            v-if="pack.price != null"
            class="font-display text-4xl font-bold tabular-nums text-inaka-terra"
          >
            {{ formatEUR(pack.price) }}
          </p>
          <BaseButtonLink :to="`/configurador?addPack=${pack.slug}`">
            Añadir a mi presupuesto
          </BaseButtonLink>
        </div>
        <NuxtLink
          to="/packs"
          class="mt-5 inline-block rounded py-1 text-sm font-semibold text-inaka-terra underline decoration-inaka-gold decoration-2 underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-inaka-gold"
        >
          {{ packs.length > 1 ? `Ver los ${packs.length} packs` : 'Ver el pack en detalle' }}
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { data: packs } = usePacks()
const pack = computed(() => packs.value[0] ?? null)
const image = computed(() => pack.value ? catalogImageUrl(pack.value) : null)
</script>
