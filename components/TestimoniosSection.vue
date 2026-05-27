<template>
  <section class="section">
    <div class="container">
      <p class="tag reveal">Testimonios</p>
      <h2 class="reveal delay-1">Lo que dicen <span class="gradient-text">nuestros clientes</span></h2>
      <div class="divider reveal delay-2"></div>

      <div class="grid">
        <div v-for="(t, i) in c.testimonios" :key="i" class="card reveal glow" :class="`delay-${i+1}`">
          <div class="card__estrellas">
            <svg v-for="s in t.estrellas" :key="s" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          </div>
          <p class="card__texto">"{{ t.texto }}"</p>
          <div class="card__autor">
            <div class="card__foto">
              <img v-if="t.foto" :src="t.foto" :alt="t.nombre" />
              <span v-else>{{ t.nombre.charAt(0) }}</span>
            </div>
            <div>
              <span class="card__nombre">{{ t.nombre }}</span>
              <span class="card__empresa" v-if="t.empresa">{{ t.empresa }}</span>
            </div>
          </div>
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
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; margin-top: 4rem; }

.card { background: var(--color-secundario); border: 1px solid var(--color-borde); padding: 2.5rem; display: flex; flex-direction: column; gap: 1.5rem; transition: border-color 0.3s; }
.card:hover { border-color: rgba(108,99,255,0.3); }

.card__estrellas { display: flex; gap: 0.25rem; color: #FFB800; }

.card__texto { font-style: italic; font-size: 1rem; line-height: 1.75; color: var(--color-texto); flex: 1; }

.card__autor { display: flex; align-items: center; gap: 1rem; padding-top: 1.25rem; border-top: 1px solid var(--color-borde); }

.card__foto { width: 48px; height: 48px; border-radius: 50%; overflow: hidden; flex-shrink: 0; border: 2px solid var(--color-acento); }
.card__foto img { width: 100%; height: 100%; object-fit: cover; }
.card__foto span { width: 100%; height: 100%; background: linear-gradient(135deg, var(--color-acento), var(--color-acento2)); display: flex; align-items: center; justify-content: center; font-family: var(--font-display), sans-serif; font-size: 1.2rem; font-weight: 800; color: white; }

.card__nombre { display: block; font-size: 0.95rem; font-weight: 600; color: var(--color-texto); }
.card__empresa { display: block; font-size: 0.78rem; color: var(--color-acento); margin-top: 0.1rem; }
</style>
