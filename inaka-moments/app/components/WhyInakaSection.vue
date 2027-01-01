<template>
  <section class="bg-inaka-cream py-16 sm:py-24">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        title="Sin letra pequeña"
        subtitle="Precios claros y condiciones honestas desde el primer momento."
      />
      <dl class="grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="rule in rules"
          :key="rule.titulo"
          class="flex gap-4"
        >
          <Icon
            :name="rule.icono"
            class="mt-0.5 h-5 w-5 shrink-0 text-inaka-terra"
            aria-hidden="true"
          />
          <div>
            <dt class="font-bold text-inaka-ink">
              {{ rule.titulo }}
            </dt>
            <dd class="mt-1 text-sm leading-relaxed text-inaka-ink/80">
              {{ rule.texto }}
            </dd>
          </div>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup lang="ts">
const { rules } = useBusinessRules()
</script>
