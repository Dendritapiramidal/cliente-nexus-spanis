<template>
  <section id="trabajos" class="section">
    <div class="container">
      <p class="tag reveal">Nuestro trabajo</p>
      <h2 class="reveal delay-1"><span class="gradient-text">Portfolio</span></h2>
      <div class="divider reveal delay-2"></div>

      <div class="filtros reveal delay-2">
        <button
          v-for="cat in categorias"
          :key="cat"
          class="filtro"
          :class="{ 'filtro--active': filtroActivo === cat }"
          @click="filtroActivo = cat"
        >{{ cat }}</button>
      </div>

      <div class="galeria">
        <div
          v-for="(t, i) in trabajosFiltrados"
          :key="t.titulo"
          class="galeria__item reveal"
          :class="[i % 5 === 0 || i % 5 === 3 ? 'galeria__item--wide' : '', `delay-${(i % 3) + 1}`]"
        >
          <img :src="t.imagen" :alt="t.titulo" />
          <div class="galeria__overlay">
            <span class="galeria__cat">{{ t.categoria }}</span>
            <h3>{{ t.titulo }}</h3>
            <p>{{ t.descripcion }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const config = useRuntimeConfig()
const c = config.public.client

const categorias   = computed(() => ['Todos', ...new Set(c.trabajos.map(t => t.categoria))])
const filtroActivo = ref('Todos')
const trabajosFiltrados = computed(() =>
  filtroActivo.value === 'Todos' ? c.trabajos : c.trabajos.filter(t => t.categoria === filtroActivo.value)
)
</script>

<style scoped>
.filtros { display: flex; flex-wrap: wrap; gap: 0.5rem; margin: 3rem 0; }
.filtro {
  padding: 0.5rem 1.25rem; background: none; border: 1px solid var(--color-borde);
  color: var(--color-texto-suave); font-family: var(--font-body), sans-serif;
  font-size: 0.78rem; font-weight: 500; border-radius: 100px; cursor: pointer; transition: all 0.25s;
}
.filtro--active { border-color: var(--color-acento); color: var(--color-acento); background: rgba(108,99,255,0.08); }
.filtro:hover { border-color: var(--color-acento); color: var(--color-acento); }

.galeria { display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 280px; gap: 8px; }
.galeria__item--wide { grid-column: span 2; }
.galeria__item { position: relative; overflow: hidden; cursor: pointer; }
.galeria__item img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s ease; filter: grayscale(20%); }
.galeria__item:hover img { transform: scale(1.06); filter: grayscale(0%); }
.galeria__overlay {
  position: absolute; inset: 0;
  background: linear-gradient(to top, rgba(5,5,16,0.95) 0%, rgba(5,5,16,0.3) 50%, transparent 100%);
  display: flex; flex-direction: column; justify-content: flex-end; padding: 1.5rem;
  opacity: 0; transition: opacity 0.4s;
}
.galeria__item:hover .galeria__overlay { opacity: 1; }
.galeria__cat { font-size: 0.65rem; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; color: var(--color-acento); margin-bottom: 0.4rem; font-family: var(--font-body), sans-serif; }
.galeria__overlay h3 { font-size: 1.2rem; color: var(--color-texto); margin-bottom: 0.3rem; }
.galeria__overlay p  { font-size: 0.85rem; color: var(--color-texto-suave); }

@media (max-width: 768px) {
  .galeria { grid-template-columns: 1fr 1fr; grid-auto-rows: 200px; }
  .galeria__item--wide { grid-column: span 1; }
}
</style>
