<template>
  <footer class="footer">
    <div class="footer__cta">
      <div class="container footer__cta-inner">
        <div>
          <h2>¿Listo para empezar <span class="gradient-text">tu proyecto?</span></h2>
          <p>Trabajemos juntos y construyamos algo increíble.</p>
        </div>
        <a :href="`https://wa.me/${c.whatsapp}`" target="_blank" class="btn btn--primary">
          Empezar ahora →
        </a>
      </div>
    </div>

    <div class="footer__main">
      <div class="container footer__inner">
        <div class="footer__brand">
          <span class="footer__nombre">{{ c.nombre }}</span>
          <p>{{ c.descripcion }}</p>
          <div class="footer__social">
            <a v-if="c.instagram" :href="`https://instagram.com/${c.instagram}`" target="_blank">ig</a>
            <a v-if="c.linkedin"  :href="`https://linkedin.com/company/${c.linkedin}`" target="_blank">in</a>
            <a :href="`https://wa.me/${c.whatsapp}`" target="_blank">wa</a>
          </div>
        </div>
        <div class="footer__links">
          <p class="footer__links-title">Navegación</p>
          <a href="#servicios">Servicios</a>
          <a href="#proceso">Proceso</a>
          <a href="#trabajos">Portfolio</a>
          <a href="#equipo">Equipo</a>
          <a href="#planes">Planes</a>
          <a href="#contacto">Contacto</a>
        </div>
        <div class="footer__links">
          <p class="footer__links-title">Contacto</p>
          <a :href="`mailto:${c.email}`">{{ c.email }}</a>
          <a :href="`https://wa.me/${c.whatsapp}`" target="_blank">+{{ c.whatsapp }}</a>
          <span v-if="c.direccion">{{ c.direccion }}</span>
        </div>
      </div>
    </div>

    <div class="footer__bottom">
      <div class="container">
        <span>© {{ new Date().getFullYear() }} {{ c.nombre }}. Todos los derechos reservados.</span>
        <span>Desarrollado por <a href="https://deuteriotech.com" target="_blank">DeuterioTech</a></span>
      </div>
    </div>
  </footer>
</template>

<script setup>
const config = useRuntimeConfig()
const c = config.public.client
</script>

<style scoped>
.footer__cta { background: linear-gradient(135deg, rgba(108,99,255,0.15), rgba(0,212,255,0.05)); border-top: 1px solid rgba(108,99,255,0.2); border-bottom: 1px solid var(--color-borde); }
.footer__cta-inner { display: flex; justify-content: space-between; align-items: center; gap: 2rem; padding: 4rem 2rem; flex-wrap: wrap; }
.footer__cta h2 { font-size: clamp(1.8rem, 3vw, 2.5rem); margin-bottom: 0.5rem; }
.footer__cta p { color: var(--color-texto-suave); }

.footer__main { background: color-mix(in srgb, var(--color-primario) 80%, black); }
.footer__inner { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 4rem; padding: 4rem 2rem 3rem; }

.footer__nombre { display: block; font-family: var(--font-display), sans-serif; font-size: 1.6rem; font-weight: 800; background: linear-gradient(135deg, var(--color-acento), var(--color-acento2)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin-bottom: 0.75rem; }
.footer__brand p { font-size: 0.9rem; max-width: 280px; margin-bottom: 1.5rem; }

.footer__social { display: flex; gap: 0.5rem; }
.footer__social a { width: 34px; height: 34px; border: 1px solid var(--color-borde); display: flex; align-items: center; justify-content: center; font-size: 0.72rem; font-weight: 700; color: var(--color-texto-suave); text-transform: uppercase; transition: all 0.2s; border-radius: 4px; font-family: var(--font-body), sans-serif; }
.footer__social a:hover { border-color: var(--color-acento); color: var(--color-acento); }

.footer__links { display: flex; flex-direction: column; gap: 0.75rem; }
.footer__links-title { font-size: 0.7rem; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; color: var(--color-texto); margin-bottom: 0.25rem; font-family: var(--font-body), sans-serif; }
.footer__links a, .footer__links span { font-size: 0.88rem; color: var(--color-texto-suave); transition: color 0.2s; }
.footer__links a:hover { color: var(--color-acento); }

.footer__bottom { border-top: 1px solid var(--color-borde); padding: 1.25rem 0; }
.footer__bottom .container { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem; font-size: 0.78rem; color: var(--color-texto-suave); padding: 0 2rem; }
.footer__bottom a { color: var(--color-acento); }

@media (max-width: 768px) { .footer__inner { grid-template-columns: 1fr; gap: 2.5rem; } .footer__cta-inner { flex-direction: column; align-items: flex-start; } }
</style>
