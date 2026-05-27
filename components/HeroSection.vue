<template>
  <section id="inicio" class="hero grid-bg">
    <!-- Orbs de fondo -->
    <div class="hero__orb hero__orb--1"></div>
    <div class="hero__orb hero__orb--2"></div>
    <div class="hero__orb hero__orb--3"></div>

    <!-- Imagen/video de fondo -->
    <div class="hero__bg" v-if="hero.imagen">
      <img :src="hero.imagen" alt="Hero" />
      <div class="hero__overlay"></div>
    </div>

    <div class="container hero__content">
      <div class="hero__badge reveal delay-1">
        <span class="hero__badge-dot"></span>
        {{ c.rubro }}
      </div>

      <h1 class="hero__title reveal delay-2">
        {{ tituloParte1 }}
        <span class="gradient-text">{{ tituloParte2 }}</span>
      </h1>

      <p class="hero__sub reveal delay-3">{{ hero.subtitulo }}</p>

      <div class="hero__actions reveal delay-4">
        <a :href="`https://wa.me/${c.whatsapp}`" target="_blank" class="btn btn--primary">
          {{ hero.cta }}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
        <a href="#trabajos" class="btn btn--outline">{{ hero.ctaSecundario || 'Ver trabajos' }}</a>
      </div>

      <!-- Stats flotantes -->
      <div class="hero__stats reveal delay-5">
        <div class="hero__stat" v-for="s in c.sobre.stats.slice(0,3)" :key="s.label">
          <span class="hero__stat-num gradient-text">{{ s.num }}</span>
          <span class="hero__stat-label">{{ s.label }}</span>
        </div>
      </div>
    </div>

    <div class="hero__scroll">
      <div class="hero__scroll-line"></div>
      <span>Scroll</span>
    </div>
  </section>
</template>

<script setup>
const config = useRuntimeConfig()
const c      = config.public.client
const hero   = c.hero

// Divide el título en dos partes para el efecto de gradiente
const palabras    = (hero.titulo || '').split(' ')
const mitad       = Math.ceil(palabras.length / 2)
const tituloParte1 = palabras.slice(0, mitad).join(' ') + ' '
const tituloParte2 = palabras.slice(mitad).join(' ')
</script>

<style scoped>
.hero {
  position: relative; min-height: 100svh;
  display: flex; align-items: center; overflow: hidden;
}
.hero__bg { position: absolute; inset: 0; z-index: 0; }
.hero__bg img { width: 100%; height: 100%; object-fit: cover; }
.hero__overlay { position: absolute; inset: 0; background: linear-gradient(135deg, rgba(5,5,16,0.95) 0%, rgba(5,5,16,0.7) 100%); }

/* Orbs */
.hero__orb {
  position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none;
}
.hero__orb--1 { width: 600px; height: 600px; background: rgba(108,99,255,0.15); top: -200px; right: -100px; animation: float1 8s ease-in-out infinite; }
.hero__orb--2 { width: 400px; height: 400px; background: rgba(0,212,255,0.1); bottom: -100px; left: 10%; animation: float2 10s ease-in-out infinite; }
.hero__orb--3 { width: 300px; height: 300px; background: rgba(108,99,255,0.08); top: 30%; left: -50px; animation: float1 12s ease-in-out infinite reverse; }

@keyframes float1 { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-30px) scale(1.05); } }
@keyframes float2 { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(20px) scale(0.95); } }

.hero__content { position: relative; z-index: 1; max-width: 900px; padding-top: 9rem; }

.hero__badge {
  display: inline-flex; align-items: center; gap: 0.5rem;
  padding: 0.4rem 1rem; border: 1px solid rgba(108,99,255,0.3);
  background: rgba(108,99,255,0.08); border-radius: 100px;
  font-size: 0.72rem; font-weight: 600; letter-spacing: 0.15em; text-transform: uppercase;
  color: var(--color-acento); margin-bottom: 2rem;
  font-family: var(--font-body), sans-serif;
}
.hero__badge-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--color-acento); animation: pulse 2s ease-in-out infinite; }
@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }

.hero__title { margin-bottom: 1.5rem; line-height: 1.05; }

.hero__sub { font-size: 1.2rem; color: var(--color-texto-suave); max-width: 580px; margin-bottom: 3rem; }

.hero__actions { display: flex; flex-wrap: wrap; gap: 1rem; margin-bottom: 4rem; }

.hero__stats {
  display: flex; gap: 3rem; padding-top: 3rem;
  border-top: 1px solid rgba(255,255,255,0.08);
}
.hero__stat { display: flex; flex-direction: column; gap: 0.2rem; }
.hero__stat-num { font-family: var(--font-display), sans-serif; font-size: 2.5rem; font-weight: 800; line-height: 1; }
.hero__stat-label { font-size: 0.78rem; color: var(--color-texto-suave); letter-spacing: 0.05em; }

.hero__scroll {
  position: absolute; bottom: 2rem; left: 50%; transform: translateX(-50%);
  display: flex; flex-direction: column; align-items: center; gap: 0.5rem; z-index: 1;
}
.hero__scroll-line { width: 1px; height: 50px; background: linear-gradient(to bottom, transparent, var(--color-acento)); animation: scrollPulse 2s ease-in-out infinite; }
.hero__scroll span { font-size: 0.6rem; letter-spacing: 0.25em; text-transform: uppercase; color: var(--color-acento); font-family: var(--font-body), sans-serif; }
@keyframes scrollPulse { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }

@media (max-width: 600px) {
  .hero__actions { flex-direction: column; }
  .hero__stats { gap: 2rem; flex-wrap: wrap; }
}
</style>
