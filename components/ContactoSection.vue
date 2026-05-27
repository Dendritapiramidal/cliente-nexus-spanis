<template>
  <section id="contacto" class="section section--alt">
    <div class="container contacto__inner">
      <div class="contacto__info">
        <p class="tag reveal">Contacto</p>
        <h2 class="reveal delay-1">¿Tenés un proyecto <span class="gradient-text">en mente?</span></h2>
        <div class="divider reveal delay-2"></div>
        <p class="reveal delay-2">Contanos tu idea y te respondemos en menos de 24 horas con una propuesta personalizada.</p>

        <div class="contacto__links">
          <a :href="`https://wa.me/${c.whatsapp}`" target="_blank" class="contacto__link reveal delay-3">
            <div class="contacto__link-icon">
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            </div>
            <div><span class="contacto__link-label">WhatsApp</span><span class="contacto__link-value">+{{ c.whatsapp }}</span></div>
          </a>

          <a :href="`mailto:${c.email}`" class="contacto__link reveal delay-4">
            <div class="contacto__link-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            </div>
            <div><span class="contacto__link-label">Email</span><span class="contacto__link-value">{{ c.email }}</span></div>
          </a>

          <div class="contacto__link reveal delay-5" v-if="c.direccion">
            <div class="contacto__link-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            </div>
            <div><span class="contacto__link-label">Ubicación</span><span class="contacto__link-value">{{ c.direccion }}</span></div>
          </div>
        </div>

        <!-- Mapa -->
        <div class="mapa reveal delay-5" v-if="c.mapa">
          <iframe :src="c.mapa" style="border:0" allowfullscreen loading="lazy"></iframe>
        </div>
      </div>

      <!-- Formulario real -->
      <form class="contacto__form reveal delay-2" @submit.prevent="enviar">
        <div class="form__row">
          <div class="campo">
            <label>Nombre *</label>
            <input v-model="form.nombre" type="text" placeholder="Tu nombre" required />
          </div>
          <div class="campo">
            <label>Email *</label>
            <input v-model="form.email" type="email" placeholder="tu@email.com" required />
          </div>
        </div>
        <div class="campo">
          <label>Empresa</label>
          <input v-model="form.empresa" type="text" placeholder="Nombre de tu empresa (opcional)" />
        </div>
        <div class="campo">
          <label>Servicio de interés</label>
          <select v-model="form.servicio">
            <option value="">Seleccioná un servicio</option>
            <option v-for="s in c.servicios" :key="s.titulo" :value="s.titulo">{{ s.titulo }}</option>
          </select>
        </div>
        <div class="campo">
          <label>Mensaje *</label>
          <textarea v-model="form.mensaje" rows="5" placeholder="Contanos sobre tu proyecto..." required></textarea>
        </div>
        <button type="submit" class="btn btn--primary" style="width:100%; justify-content:center" :disabled="enviando">
          <span v-if="!enviando">Enviar mensaje →</span>
          <span v-else>Enviando...</span>
        </button>
        <p v-if="enviado" class="form__ok">✓ Mensaje enviado. Te respondemos en menos de 24hs.</p>
      </form>
    </div>
  </section>
</template>

<script setup>
const config  = useRuntimeConfig()
const c       = config.public.client
const enviando = ref(false)
const enviado  = ref(false)

const form = reactive({ nombre: '', email: '', empresa: '', servicio: '', mensaje: '' })

function enviar() {
  const texto = encodeURIComponent(
    `Hola! Soy ${form.nombre} (${form.email})${form.empresa ? ` de ${form.empresa}` : ''}.\n\nServicio: ${form.servicio || 'No especificado'}\n\n${form.mensaje}`
  )
  window.open(`https://wa.me/${c.whatsapp}?text=${texto}`, '_blank')
  enviado.value = true
  setTimeout(() => {
    enviado.value = false
    Object.assign(form, { nombre: '', email: '', empresa: '', servicio: '', mensaje: '' })
  }, 4000)
}
</script>

<style scoped>
.contacto__inner { display: grid; grid-template-columns: 1fr 1.2fr; gap: 5rem; align-items: start; }

.contacto__info > p { font-size: 1rem; max-width: 360px; margin-bottom: 2.5rem; }

.contacto__links { display: flex; flex-direction: column; gap: 1rem; margin-bottom: 2.5rem; }
.contacto__link { display: flex; align-items: center; gap: 1rem; padding: 1rem 1.25rem; border: 1px solid var(--color-borde); transition: border-color 0.3s; cursor: pointer; }
.contacto__link:hover { border-color: var(--color-acento); }
.contacto__link-icon { width: 40px; height: 40px; border: 1px solid var(--color-borde); display: flex; align-items: center; justify-content: center; color: var(--color-acento); flex-shrink: 0; transition: all 0.3s; }
.contacto__link:hover .contacto__link-icon { background: rgba(108,99,255,0.1); border-color: var(--color-acento); }
.contacto__link div { display: flex; flex-direction: column; gap: 0.1rem; }
.contacto__link-label { font-size: 0.68rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-texto-suave); font-family: var(--font-body), sans-serif; }
.contacto__link-value { font-size: 0.92rem; color: var(--color-texto); }

.mapa { height: 220px; overflow: hidden; border: 1px solid var(--color-borde); }
.mapa iframe { width: 100%; height: 100%; filter: grayscale(80%) invert(90%) contrast(80%); }

/* Formulario */
.contacto__form { display: flex; flex-direction: column; gap: 1.25rem; background: var(--color-primario); border: 1px solid var(--color-borde); padding: 2.5rem; }

.form__row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; }

.campo { display: flex; flex-direction: column; gap: 0.4rem; }
.campo label { font-size: 0.7rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--color-texto-suave); font-family: var(--font-body), sans-serif; }
.campo input, .campo textarea, .campo select { background: var(--color-secundario); border: 1px solid var(--color-borde); color: var(--color-texto); font-family: var(--font-body), sans-serif; font-size: 0.95rem; padding: 0.85rem 1rem; outline: none; resize: vertical; transition: border-color 0.25s; width: 100%; border-radius: 0; }
.campo input:focus, .campo textarea:focus, .campo select:focus { border-color: var(--color-acento); }

.form__ok { text-align: center; font-size: 0.88rem; color: #22c55e; padding: 0.75rem; background: rgba(34,197,94,0.1); border: 1px solid rgba(34,197,94,0.3); }

@media (max-width: 900px) { .contacto__inner { grid-template-columns: 1fr; gap: 3rem; } .form__row { grid-template-columns: 1fr; } }
</style>
