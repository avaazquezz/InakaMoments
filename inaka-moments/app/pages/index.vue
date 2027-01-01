<template>
  <main>
    <HeroSection />
    <OccasionsSection />
    <CatalogTeaser />
    <PackSpotlight />
    <HowItWorksSection />
    <!-- Galería y reseñas se autoocultan mientras no haya contenido real -->
    <SocialProofGallery />
    <TestimonialsSection />
    <WhyInakaSection />
    <AboutSection />
    <ServiceAreaSection />
    <FaqTeaserSection />
    <FinalCtaSection />
  </main>
</template>

<script setup lang="ts">
import { buildFaqPageSchema, buildBusinessReviewsSchema } from '~~/shared/schema'

useHead({
  title: 'Inaka Moments — Decoración de eventos con alma',
  meta: [
    {
      name: 'description',
      content: 'Diseñamos experiencias únicas para cumpleaños, baby showers, bautizos, comuniones y eventos corporativos. Cada detalle cuidado con mimo.',
    },
    { property: 'og:title', content: 'Inaka Moments — Decoración de eventos con alma' },
    { property: 'og:description', content: 'Diseñamos experiencias únicas para cumpleaños, baby showers, bautizos, comuniones y eventos corporativos en Abrera y Barcelona.' },
    { property: 'og:image', content: DEFAULT_OG_IMAGE },
  ],
})

// Mismos subconjuntos que renderizan FaqTeaserSection/TestimonialsSection —
// el JSON-LD debe reflejar exactamente el contenido visible en la página.
const { data: faqs } = useFaqs()
const { data: testimonios } = useTestimonials()

useJsonLd('home', () => [
  buildFaqPageSchema(faqs.value.slice(0, 4)),
  buildBusinessReviewsSchema('Inaka Moments', 'https://inakamoments.com', testimonios.value.slice(0, 3)),
].filter((s): s is Record<string, unknown> => s !== null))
</script>
