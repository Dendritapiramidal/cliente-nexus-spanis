<template>
  <section id="equipo" class="section section--alt">
    <div class="container">
      <p class="tag reveal">Quiénes somos</p>
      <h2 class="reveal delay-1">Nuestro <span class="gradient-text">equipo</span></h2>
      <div class="divider reveal delay-2"></div>
      <p class="intro reveal delay-2">{{ c.sobre.texto }}</p>

      <div class="grid">
        <div v-for="(m, i) in c.equipo" :key="i" class="card reveal glow" :class="`delay-${i+1}`">
          <div class="card__foto">
            <img v-if="m.foto" :src="m.foto" :alt="m.nombre" />
            <div v-else class="card__foto-placeholder">{{ m.nombre.charAt(0) }}</div>
            <div class="card__foto-overlay">
              <a v-if="m.linkedin" :href="`https://linkedin.com/in/${m.linkedin}`" target="_blank" class="card__social">in</a>
              <a v-if="m.instagram" :href="`https://instagram.com/${m.instagram}`" target="_blank" class="card__social">ig</a>
            </div>
          </div>
          <div class="card__info">
            <h3>{{ m.nombre }}</h3>
            <span class="card__rol">{{ m.rol }}</span>
          </div>
        </div>
      </div>

      <!-- Stats -->
      <div class="stats reveal delay-3">
        <div v-for="s in c.sobre.stats" :key="s.label" class="stat">
          <span class="stat__num gradient-text">{{ s.num }}</span>
          <span class="stat__label">{{ s.label }}</span>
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
.intro { font-size: 1.05rem; max-width: 600px; margin-bottom: 4rem; }

.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 1.5rem; margin-bottom: 5rem; }

.card { background: var(--color-primario); border: 1px solid var(--color-borde); overflow: hidden; transition: border-color 0.3s; }
.card:hover { border-color: rgba(108,99,255,0.4); }

.card__foto { position: relative; aspect-ratio: 1; overflow: hidden; }
.card__foto img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s; filter: grayscale(30%); }
.card:hover .card__foto img { transform: scale(1.05); filter: grayscale(0%); }
.card__foto-placeholder { width: 100%; height: 100%; background: linear-gradient(135deg, var(--color-acento), var(--color-acento2)); display: flex; align-items: center; justify-content: center; font-family: var(--font-display), sans-serif; font-size: 4rem; font-weight: 800; color: white; }

.card__foto-overlay { position: absolute; inset: 0; background: rgba(5,5,16,0.7); display: flex; align-items: center; justify-content: center; gap: 1rem; opacity: 0; transition: opacity 0.3s; }
.card:hover .card__foto-overlay { opacity: 1; }
.card__social { width: 36px; height: 36px; border: 1px solid rgba(255,255,255,0.3); color: white; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 700; border-radius: 4px; transition: all 0.2s; font-family: var(--font-body), sans-serif; }
.card__social:hover { background: var(--color-acento); border-color: var(--color-acento); }

.card__info { padding: 1.5rem; }
.card__info h3 { font-size: 1.1rem; color: var(--color-texto); margin-bottom: 0.3rem; }
.card__rol { font-size: 0.78rem; color: var(--color-acento); letter-spacing: 0.08em; text-transform: uppercase; font-family: var(--font-body), sans-serif; font-weight: 600; }

.stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 2rem; padding: 3rem; border: 1px solid var(--color-borde); background: var(--color-primario); text-align: center; }
.stat__num { display: block; font-family: var(--font-display), sans-serif; font-size: 3rem; font-weight: 800; line-height: 1; margin-bottom: 0.4rem; }
.stat__label { font-size: 0.78rem; color: var(--color-texto-suave); text-transform: uppercase; letter-spacing: 0.1em; font-family: var(--font-body), sans-serif; }
</style>
