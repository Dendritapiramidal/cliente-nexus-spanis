<template>
  <section id="servicios" class="section">
    <div class="container">
      <p class="tag reveal">Qué hacemos</p>
      <h2 class="reveal delay-1">Nuestros <span class="gradient-text">servicios</span></h2>
      <div class="divider reveal delay-2"></div>
      <p class="intro reveal delay-2">Soluciones digitales completas para cada etapa de tu negocio.</p>

      <div class="grid">
        <div
          v-for="(s, i) in c.servicios"
          :key="i"
          class="card reveal glow"
          :class="`delay-${(i % 3) + 1}`"
        >
          <div class="card__top">
            <span class="card__icono">{{ s.icono }}</span>
            <span v-if="s.badge" class="badge">{{ s.badge }}</span>
          </div>
          <h3>{{ s.titulo }}</h3>
          <p>{{ s.descripcion }}</p>
          <div class="card__footer">
            <span class="card__precio">{{ s.precio }}</span>
            <a :href="`https://wa.me/${c.whatsapp}?text=Hola, me interesa el servicio de ${s.titulo}`" target="_blank" class="card__link">
              Consultar →
            </a>
          </div>
          <div class="card__glow-line"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const config = useRuntimeConfig()
const c = config.public.client
</script>

<style scoped>
.intro { font-size: 1.1rem; max-width: 500px; margin-bottom: 4rem; }

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 1.5px;
}

.card {
  padding: 2.5rem;
  background: var(--color-secundario);
  border: 1px solid var(--color-borde);
  position: relative; overflow: hidden;
  transition: all 0.4s ease; cursor: default;
}
.card:hover { border-color: rgba(108,99,255,0.4); background: color-mix(in srgb, var(--color-acento) 4%, var(--color-secundario)); }

.card__top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem; }
.card__icono { font-size: 2rem; color: var(--color-acento); transition: transform 0.3s; }
.card:hover .card__icono { transform: scale(1.2) rotate(5deg); }

.card h3 { font-size: 1.25rem; color: var(--color-texto); margin-bottom: 0.75rem; }
.card p  { font-size: 0.92rem; line-height: 1.7; flex: 1; }

.card__footer { display: flex; justify-content: space-between; align-items: center; margin-top: 2rem; padding-top: 1.25rem; border-top: 1px solid var(--color-borde); }
.card__precio { font-size: 0.85rem; font-weight: 600; color: var(--color-acento); font-family: var(--font-display), sans-serif; }
.card__link { font-size: 0.78rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--color-texto-suave); transition: color 0.3s; }
.card:hover .card__link { color: var(--color-acento); }

.card__glow-line { position: absolute; bottom: 0; left: 0; width: 0; height: 2px; background: linear-gradient(90deg, var(--color-acento), var(--color-acento2)); transition: width 0.4s ease; }
.card:hover .card__glow-line { width: 100%; }
</style>
