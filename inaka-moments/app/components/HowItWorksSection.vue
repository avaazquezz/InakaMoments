<template>
  <section class="bg-white py-16 sm:py-24">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        title="Cómo funciona"
        subtitle="De la idea al día del evento en cuatro pasos."
        link-to="/como-funciona"
        link-label="Detalles y condiciones"
      />
      <ol class="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        <li
          v-for="(paso, i) in PROCESO_PASOS"
          :key="paso.titulo"
          class="flex gap-4 border-t-2 border-inaka-nude pt-5 lg:flex-col lg:gap-3"
        >
          <span
            class="font-display text-4xl font-bold leading-none tabular-nums text-inaka-mauve"
            aria-hidden="true"
          >{{ i + 1 }}</span>
          <div>
            <h3 class="font-bold text-inaka-ink">
              {{ paso.titulo }}
            </h3>
            <p class="mt-1.5 text-sm leading-relaxed text-inaka-ink/80">
              {{ paso.descripcion }}
            </p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup lang="ts">
// PROCESO_PASOS se auto-importa desde app/utils/content.ts
</script>
