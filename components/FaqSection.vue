<template>
  <section class="section section--alt">
    <div class="container faq__inner">
      <div class="faq__left">
        <p class="tag reveal">FAQ</p>
        <h2 class="reveal delay-1">Preguntas <span class="gradient-text">frecuentes</span></h2>
        <div class="divider reveal delay-2"></div>
        <p class="reveal delay-2">¿No encontrás lo que buscás? Escribinos sin compromiso.</p>
        <a :href="`https://wa.me/${c.whatsapp}`" target="_blank" class="btn btn--primary reveal delay-3" style="margin-top:2rem">
          Hacer una pregunta
        </a>
      </div>

      <div class="faq__list">
        <div
          v-for="(item, i) in c.faq"
          :key="i"
          class="faq__item reveal"
          :class="[{ 'faq__item--open': abierto === i }, `delay-${i+1}`]"
          @click="abierto = abierto === i ? null : i"
        >
          <div class="faq__pregunta">
            <span>{{ item.pregunta }}</span>
            <div class="faq__icon">
              <span></span><span></span>
            </div>
          </div>
          <div class="faq__respuesta">
            <p>{{ item.respuesta }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const config  = useRuntimeConfig()
const c       = config.public.client
const abierto = ref(0)
</script>

<style scoped>
.faq__inner { display: grid; grid-template-columns: 1fr 1.5fr; gap: 6rem; align-items: start; }
.faq__left p { font-size: 1rem; max-width: 300px; }

.faq__list { display: flex; flex-direction: column; gap: 0; }

.faq__item {
  border-bottom: 1px solid var(--color-borde);
  cursor: pointer; transition: border-color 0.3s;
}
.faq__item:first-child { border-top: 1px solid var(--color-borde); }
.faq__item--open { border-color: rgba(108,99,255,0.3); }

.faq__pregunta {
  display: flex; justify-content: space-between; align-items: center;
  padding: 1.5rem 0; gap: 1rem;
}
.faq__pregunta span { font-size: 1rem; font-weight: 500; color: var(--color-texto); line-height: 1.5; }

.faq__icon {
  width: 28px; height: 28px; border: 1px solid var(--color-borde); border-radius: 50%;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  position: relative; transition: border-color 0.3s, background 0.3s;
}
.faq__item--open .faq__icon { border-color: var(--color-acento); background: rgba(108,99,255,0.1); }
.faq__icon span { position: absolute; background: var(--color-texto-suave); border-radius: 2px; transition: all 0.3s; }
.faq__icon span:nth-child(1) { width: 10px; height: 1.5px; }
.faq__icon span:nth-child(2) { width: 1.5px; height: 10px; }
.faq__item--open .faq__icon span:nth-child(2) { transform: rotate(90deg); opacity: 0; }

.faq__respuesta {
  max-height: 0; overflow: hidden; transition: max-height 0.4s ease, padding 0.3s ease;
}
.faq__item--open .faq__respuesta { max-height: 300px; padding-bottom: 1.5rem; }
.faq__respuesta p { font-size: 0.95rem; line-height: 1.75; }

@media (max-width: 768px) { .faq__inner { grid-template-columns: 1fr; gap: 3rem; } }
</style>
