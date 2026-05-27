<template>
  <header class="nav" :class="{ 'nav--scrolled': scrolled }">
    <div class="container nav__inner">
      <a href="#inicio" class="nav__logo">
        <img v-if="c.logo" :src="c.logo" :alt="c.nombre" class="nav__logo-img" />
        <span v-else class="nav__logo-text">{{ c.nombre }}</span>
      </a>

      <nav class="nav__links" :class="{ 'nav__links--open': menuOpen }">
        <a href="#servicios"  @click="menuOpen=false">Servicios</a>
        <a href="#proceso"    @click="menuOpen=false">Proceso</a>
        <a href="#trabajos"   @click="menuOpen=false">Trabajos</a>
        <a href="#equipo"     @click="menuOpen=false">Equipo</a>
        <a href="#planes"     @click="menuOpen=false">Planes</a>
        <a href="#contacto"   @click="menuOpen=false">Contacto</a>
      </nav>

      <a :href="`https://wa.me/${c.whatsapp}`" target="_blank" class="btn btn--primary nav__cta">
        Hablemos
      </a>

      <button class="nav__hamburger" @click="menuOpen = !menuOpen" :class="{ 'nav__hamburger--open': menuOpen }">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>
</template>

<script setup>
const config  = useRuntimeConfig()
const c       = config.public.client
const scrolled = ref(false)
const menuOpen = ref(false)
onMounted(() => {
  window.addEventListener('scroll', () => { scrolled.value = window.scrollY > 60 })
})
</script>

<style scoped>
.nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  padding: 1.5rem 0; transition: all 0.4s ease;
}
.nav--scrolled {
  background: rgba(5,5,16,0.92);
  backdrop-filter: blur(20px);
  padding: 1rem 0;
  border-bottom: 1px solid var(--color-borde);
}
.nav__inner { display: flex; align-items: center; gap: 2rem; }
.nav__logo-img { height: 36px; width: auto; }
.nav__logo-text {
  font-family: var(--font-display), sans-serif;
  font-size: 1.4rem; font-weight: 800;
  background: linear-gradient(135deg, var(--color-acento), var(--color-acento2));
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}
.nav__links { display: flex; align-items: center; gap: 2rem; margin-left: auto; }
.nav__links a {
  font-size: 0.78rem; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase;
  color: var(--color-texto-suave); transition: color 0.3s;
}
.nav__links a:hover { color: var(--color-acento); }
.nav__cta { margin-left: 1rem; padding: 0.6rem 1.5rem; font-size: 0.75rem; border-radius: 4px; }
.nav__hamburger { display: none; flex-direction: column; gap: 5px; background: none; border: none; cursor: pointer; margin-left: auto; }
.nav__hamburger span { display: block; width: 24px; height: 1.5px; background: var(--color-texto); transition: all 0.3s; }
.nav__hamburger--open span:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
.nav__hamburger--open span:nth-child(2) { opacity: 0; }
.nav__hamburger--open span:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }
@media (max-width: 900px) {
  .nav__hamburger { display: flex; }
  .nav__cta { display: none; }
  .nav__links {
    position: fixed; top: 0; left: 0; right: 0; bottom: 0;
    flex-direction: column; justify-content: center; background: var(--color-primario);
    gap: 2.5rem; transform: translateX(100%); transition: transform 0.4s ease; margin-left: 0;
  }
  .nav__links--open { transform: translateX(0); }
  .nav__links a { font-size: 1.1rem; }
}
</style>
