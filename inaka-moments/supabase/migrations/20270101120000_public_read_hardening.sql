-- ═════════════════════════════════════════════════════════════════════════
-- Inaka Moments — cerrar la lectura pública de datos personales
--
-- RLS decide qué FILAS se ven, no qué columnas. Con `select *` y la anon key
-- (que es pública) cualquiera podía leer, de las reseñas publicadas, el email
-- del cliente y el token del enlace, y de `site_content.settings` el teléfono
-- de Bizum de la dueña.
--
-- ⚠️ Aplicar DESPUÉS de desplegar el código que acompaña a esta migración: la
-- versión anterior de la web pide `select *` y se quedaría sin reseñas.
-- ═════════════════════════════════════════════════════════════════════════

-- Reseñas: solo las columnas que se pintan en la web.
revoke select on public.testimonials from anon, authenticated;
grant select (id, author, event_type, quote, rating, published, sort_order, created_at)
  on public.testimonials to anon, authenticated;

-- Contenido: la web lo lee por /api/site-content, que quita las claves internas.
drop policy if exists "public read site_content" on public.site_content;
create policy "public read site_content" on public.site_content
  for select to anon, authenticated using (section <> 'settings');
