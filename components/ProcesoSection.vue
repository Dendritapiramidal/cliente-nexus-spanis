<template>
  <section id="proceso" class="section section--alt">
    <div class="container">
      <p class="tag reveal">Cómo trabajamos</p>
      <h2 class="reveal delay-1">Nuestro <span class="gradient-text">proceso</span></h2>
      <div class="divider reveal delay-2"></div>

      <div class="timeline">
        <div class="timeline__line"></div>
        <div
          v-for="(paso, i) in c.proceso"
          :key="i"
          class="paso reveal"
          :class="[i % 2 === 0 ? 'paso--left' : 'paso--right', `delay-${i + 1}`]"
        >
          <div class="paso__card glow">
            <div class="paso__num gradient-text">{{ paso.num }}</div>
            <div class="paso__icono">{{ paso.icono }}</div>
            <h3>{{ paso.titulo }}</h3>
            <p>{{ paso.descripcion }}</p>
          </div>
          <div class="paso__dot">
            <div class="paso__dot-inner"></div>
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
.timeline {
  position: relative;
  margin-top: 4rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.timeline__line {
  position: absolute;
  left: 50%;
  top: 0; bottom: 0;
  width: 1px;
  background: linear-gradient(to bottom, transparent, var(--color-acento), var(--color-acento2), transparent);
  transform: translateX(-50%);
}

.paso {
  display: flex;
  align-items: center;
  width: 50%;
  position: relative;
}

.paso--left  { align-self: flex-start; padding-right: 4rem; justify-content: flex-end; }
.paso--right { align-self: flex-end;   padding-left: 4rem;  justify-content: flex-start; }

.paso__card {
  background: var(--color-primario);
  border: 1px solid var(--color-borde);
  padding: 2rem;
  max-width: 420px;
  transition: border-color 0.3s;
}
.paso__card:hover { border-color: rgba(108,99,255,0.4); }

.paso__num {
  font-family: var(--font-display), sans-serif;
  font-size: 3.5rem; font-weight: 800;
  line-height: 1; margin-bottom: 0.5rem; opacity: 0.4;
}
.paso__icono { font-size: 1.5rem; margin-bottom: 0.75rem; }
.paso__card h3 { font-size: 1.25rem; color: var(--color-texto); margin-bottom: 0.5rem; }
.paso__card p  { font-size: 0.92rem; }

.paso__dot {
  position: absolute;
  width: 20px; height: 20px;
  border-radius: 50%;
  background: var(--color-primario);
  border: 2px solid var(--color-acento);
  display: flex; align-items: center; justify-content: center;
}
.paso--left  .paso__dot { right: -10px; }
.paso--right .paso__dot { left:  -10px; }

.paso__dot-inner {
  width: 8px; height: 8px; border-radius: 50%;
  background: linear-gradient(135deg, var(--color-acento), var(--color-acento2));
}

@media (max-width: 768px) {
  .timeline__line { left: 20px; }
  .paso { width: 100%; padding-left: 3.5rem !important; padding-right: 0 !important; justify-content: flex-start !important; }
  .paso__dot { left: 10px !important; right: auto !important; }
}
</style>
