<template>
  <section
    v-if="destacadas.length"
    class="bg-white py-16 sm:py-24"
  >
    <div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        title="Preguntas frecuentes"
        link-to="/faq"
        link-label="Ver todas"
      />

      <div class="flex flex-col divide-y divide-inaka-nude border-y border-inaka-nude">
        <details
          v-for="faq in destacadas"
          :key="faq.id"
          class="group"
        >
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl py-4 font-semibold text-inaka-terra outline-none marker:hidden focus-visible:ring-2 focus-visible:ring-inaka-gold">
            {{ faq.question }}
            <Icon
              name="lucide:plus"
              class="h-5 w-5 shrink-0 text-inaka-terra transition-transform duration-200 group-open:rotate-45"
              aria-hidden="true"
            />
          </summary>
          <p class="pb-5 text-sm leading-relaxed text-inaka-ink/80">
            {{ faq.answer }}
          </p>
        </details>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { data: faqs } = useFaqs()
const destacadas = computed(() => faqs.value.slice(0, 4))
</script>
