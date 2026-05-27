<template>
  <section id="planes" class="section">
    <div class="container">
      <p class="tag reveal">Inversión</p>
      <h2 class="reveal delay-1">Planes y <span class="gradient-text">precios</span></h2>
      <div class="divider reveal delay-2"></div>
      <p class="intro reveal delay-2">Sin sorpresas. Elegí el plan que mejor se adapte a tu proyecto.</p>

      <div class="grid">
        <div
          v-for="(plan, i) in c.planes"
          :key="plan.nombre"
          class="card reveal glow"
          :class="[{ 'card--destacado': plan.destacado }, `delay-${i+1}`]"
        >
          <div v-if="plan.destacado" class="card__popular">Más elegido</div>
          <div class="card__header">
            <h3>{{ plan.nombre }}</h3>
            <p class="card__desc">{{ plan.descripcion }}</p>
            <div class="card__precio">
              <span class="card__moneda">{{ plan.moneda }}</span>
              <span class="card__monto">{{ plan.precio }}</span>
              <span class="card__periodo">/ {{ plan.periodo }}</span>
            </div>
          </div>
          <ul class="card__items">
            <li v-for="item in plan.items" :key="item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              {{ item }}
            </li>
          </ul>
          <a :href="`https://wa.me/${c.whatsapp}?text=Hola, me interesa el plan ${plan.nombre}`" target="_blank" class="btn" :class="plan.destacado ? 'btn--primary' : 'btn--outline'" style="width:100%; justify-content:center">
            {{ plan.cta }}
          </a>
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
.intro { font-size: 1.05rem; max-width: 500px; margin-bottom: 4rem; }

.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; align-items: start; }

.card {
  background: var(--color-secundario); border: 1px solid var(--color-borde);
  padding: 2.5rem; position: relative; transition: border-color 0.3s;
}
.card:hover { border-color: rgba(108,99,255,0.3); }

.card--destacado {
  border-color: var(--color-acento) !important;
  background: color-mix(in srgb, var(--color-acento) 5%, var(--color-secundario));
}

.card__popular {
  position: absolute; top: -14px; left: 50%; transform: translateX(-50%);
  background: linear-gradient(135deg, var(--color-acento), var(--color-acento2));
  color: white; font-size: 0.68rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase;
  padding: 0.3rem 1rem; border-radius: 100px; white-space: nowrap;
  font-family: var(--font-body), sans-serif;
}

.card__header { margin-bottom: 2rem; }
.card__header h3 { font-size: 1.5rem; color: var(--color-texto); margin-bottom: 0.4rem; }
.card__desc { font-size: 0.88rem; margin-bottom: 1.5rem; }

.card__precio { display: flex; align-items: baseline; gap: 0.2rem; }
.card__moneda { font-size: 1rem; color: var(--color-texto-suave); font-weight: 500; }
.card__monto { font-family: var(--font-display), sans-serif; font-size: 3.5rem; font-weight: 800; color: var(--color-texto); line-height: 1; }
.card__periodo { font-size: 0.85rem; color: var(--color-texto-suave); }

.card__items { list-style: none; display: flex; flex-direction: column; gap: 0.85rem; margin-bottom: 2.5rem; }
.card__items li { display: flex; align-items: flex-start; gap: 0.6rem; font-size: 0.9rem; color: var(--color-texto-suave); }
.card__items svg { color: var(--color-acento); flex-shrink: 0; margin-top: 2px; }
.card--destacado .card__items li { color: var(--color-texto); }
</style>
