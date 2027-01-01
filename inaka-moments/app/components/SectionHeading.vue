<template>
  <div class="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
    <div class="max-w-2xl">
      <h2 class="text-balance font-display text-3xl font-bold text-inaka-terra sm:text-4xl">
        {{ title }}
      </h2>
      <p
        v-if="subtitle"
        class="mt-3 text-pretty leading-relaxed text-inaka-ink/80"
      >
        {{ subtitle }}
      </p>
    </div>
    <NuxtLink
      v-if="linkTo"
      :to="linkTo"
      class="group inline-flex shrink-0 items-center gap-1.5 rounded py-1 text-sm font-semibold text-inaka-terra underline decoration-inaka-gold decoration-2 underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-inaka-gold"
    >
      {{ linkLabel }}
      <Icon
        name="lucide:arrow-right"
        class="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
  linkTo?: string
  linkLabel?: string
}>()
</script>
