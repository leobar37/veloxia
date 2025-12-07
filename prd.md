# PRD: Landing Page Veloxia.pe

## Resumen Ejecutivo

**Producto:** Landing page institucional de Veloxia.pe  
**Objetivo:** Comunicar la propuesta de valor de Veloxia, generar leads de consultoría y posicionar la marca como referente en Vibe Engineering en Latinoamérica.  
**Fecha:** Diciembre 2024

---

## Problema

Las empresas que buscan desarrollo de software con IA no encuentran consultoras que ofrezcan un enfoque integral (Vibe Engineering). La mayoría solo ofrece "vibe coding" — código con asistentes, sin metodología ni visión de producto completa.

Veloxia necesita una presencia digital que:
- Comunique su diferencial (Vibe Engineering vs Vibe Coding)
- Genere confianza con casos de éxito y productos propios
- Capture leads calificados para consultoría
- Posicione la marca para conferencias y capacitaciones

---

## Usuarios Objetivo

| Segmento | Descripción | Necesidad Principal |
|----------|-------------|---------------------|
| **CTOs / Tech Leads** | Líderes técnicos de startups y empresas medianas | Buscan equipos externos confiables para escalar desarrollo |
| **Founders no-técnicos** | Emprendedores con idea pero sin equipo de desarrollo | Necesitan un partner que construya su MVP |
| **Organizadores de eventos** | Comunidades tech, universidades, empresas | Buscan speakers sobre IA y desarrollo moderno |
| **Equipos de desarrollo** | Devs que quieren adoptar herramientas AI | Buscan capacitación práctica y actualizada |

---

## Propuesta de Valor

> **"Vibe Engineering: IA en todo el ciclo de desarrollo, no solo en el código"**

**Diferenciadores clave:**
1. Metodología propia (Vibe Engineering) documentada y replicable
2. Productos propios como prueba de capacidad (TheElena.me, Gym-Space.com)
3. Filosofía: "Para aprovechar más la IA, hay que ser un buen ingeniero"
4. Equipo que no solo construye, también capacita y da conferencias

---

## Estructura de la Landing

### Hero Section
- Headline principal con propuesta de valor
- Subheadline que explique Vibe Engineering en una línea
- CTA principal: "Agenda una llamada" o "Conoce nuestra metodología"
- Visual que represente el concepto (diagrama simplificado o animación)

### Qué es Vibe Engineering
- Comparación visual Vibe Coding vs Vibe Engineering
- Diagrama del ciclo completo (Requirements → Analytics)
- Mantra: "Para aprovechar más la IA, hay que ser un buen ingeniero"

### Servicios
Tres cards con:
- **Consultoría** — Desarrollo de software a medida con IA integrada
- **Conferencias** — Charlas sobre herramientas AI y tendencias
- **Capacitación** — Workshops para equipos de desarrollo

### Productos Propios
Showcase de:
- TheElena.me — Breve descripción + link
- Gym-Space.com — Breve descripción + link
- Mensaje: "No solo construimos para otros, también creamos lo nuestro"

### Cómo Trabajamos
- Pipeline simplificado: Discovery → Scope → Build → Launch
- Tiempos estimados
- Énfasis en demos semanales y comunicación constante

### Stack & Tecnologías
- Logos de tecnologías principales (Next.js, Flutter, Supabase, etc.)
- Logos de herramientas AI (Claude, Cursor, v0.dev)
- No necesita ser exhaustivo, solo mostrar modernidad

### Social Proof (Fase 2)
- Testimonios de clientes
- Logos de empresas
- Métricas de impacto

### CTA Final
- Formulario de contacto o calendario embebido
- Mensaje que refuerce urgencia o escasez si aplica

### Footer
- Links a redes sociales
- Email de contacto
- Link a metodología/pipeline (documento público)

---

## User Stories

### Visitante General
- Como visitante, quiero entender qué hace Veloxia en menos de 10 segundos para decidir si sigo explorando
- Como visitante, quiero ver ejemplos de trabajo real para evaluar la calidad

### CTO / Tech Lead
- Como CTO, quiero entender la metodología de trabajo para saber si es compatible con mi equipo
- Como Tech Lead, quiero ver el stack tecnológico para evaluar fit técnico

### Founder
- Como founder, quiero saber cuánto tiempo toma un MVP para planificar mi runway
- Como founder, quiero una forma fácil de agendar una llamada para no perder tiempo

### Organizador de Eventos
- Como organizador, quiero ver los temas de conferencias disponibles para evaluar relevancia
- Como organizador, quiero un contacto directo para coordinar rápidamente

### Developer
- Como developer, quiero saber qué workshops ofrecen para proponer a mi empresa
- Como developer, quiero entender Vibe Engineering para evaluar si me interesa aprenderlo

---

## Métricas de Éxito

| Métrica | Objetivo | Cómo se mide |
|---------|----------|--------------|
| **Tiempo en página** | > 2 minutos | Analytics |
| **Scroll depth** | > 75% llegan al CTA final | Analytics |
| **Leads generados** | 10+ por mes | Formulario / Calendly |
| **Bounce rate** | < 50% | Analytics |
| **Citas agendadas** | 5+ por mes | Calendly |

---

## Contenido Requerido

### Textos
- [ ] Headline y subheadline del hero
- [ ] Copy de cada servicio (3)
- [ ] Descripción de productos propios (2)
- [ ] Explicación de Vibe Engineering vs Vibe Coding
- [ ] Copy de CTAs

### Assets
- [ ] Logo de Veloxia
- [ ] Screenshots o mockups de productos propios
- [ ] Fotos del equipo (opcional)
- [ ] Diagrama de Vibe Engineering (reutilizar del pipeline)

### Integraciones
- [x] Calendly para agendar llamadas
- [ ] Analytics (Plausible, Vercel Analytics o similar)
- [ ] Formulario de contacto simple (backup a Calendly)

---

## Fuera de Scope (V1)

- Blog
- Casos de estudio detallados
- Área de clientes / login
- Múltiples idiomas (solo español en V1)
- E-commerce / pagos online
- Chat en vivo

---

## Timeline Propuesto

| Fase | Duración | Entregable |
|------|----------|------------|
| **Diseño** | 2-3 días | Wireframes + diseño en Figma |
| **Desarrollo** | 3-4 días | Landing funcional en Next.js |
| **Contenido** | Paralelo | Textos y assets finales |
| **QA + Deploy** | 1 día | En producción |
| **Total** | ~1 semana | Landing live |

---

## Decisiones Tomadas

- [x] **Calendly** para agendar citas
- [x] **Sin precios** — Solo CTA "Contáctanos" / "Agenda una llamada"
- [x] **Sin lead magnet** por ahora (V2)
- [x] **Dominio** pendiente de configurar

---

## Design System

### Referencia Principal
**Next.js / Vercel** — Minimalista, black & white, alta densidad de información sin perder claridad.

### Paleta de Colores

| Token | Valor | Uso |
|-------|-------|-----|
| `--background` | `#000000` | Fondo principal |
| `--foreground` | `#FFFFFF` | Texto principal |
| `--muted` | `#888888` | Texto secundario, descripciones |
| `--border` | `#333333` | Bordes de cards y separadores |
| `--accent` | `#FFFFFF` | Botones primarios, highlights |
| `--accent-muted` | `#1A1A1A` | Hover states, cards |

### Tipografía

| Elemento | Font | Peso | Tamaño |
|----------|------|------|--------|
| Hero headline | Geist Sans | 700 | 48-72px |
| Section titles | Geist Sans | 600 | 32-40px |
| Body | Geist Sans | 400 | 16-18px |
| Small/Caption | Geist Sans | 400 | 14px |
| Code/Mono | Geist Mono | 400 | 14px |

### Componentes

**Botones**
- Primary: Fondo blanco, texto negro, hover con opacity
- Secondary: Borde blanco, fondo transparente, hover con fondo sutil
- Ghost: Sin borde, solo texto, hover con underline

**Cards**
- Fondo: `#0A0A0A` o transparente
- Borde: 1px `#333333`
- Border-radius: 12px
- Hover: Borde más claro o glow sutil

**Espaciado**
- Secciones: 120-160px vertical
- Entre elementos: 24-48px
- Padding cards: 24-32px

### Efectos

- **Gradientes:** Sutiles, de negro a gris oscuro
- **Glow:** Opcional en elementos destacados (blur blanco)
- **Transiciones:** 200-300ms ease, solo en hover/focus
- **Sin sombras:** Usar bordes y fondos para jerarquía

### Estructura Visual del Hero

```
┌─────────────────────────────────────────────────────┐
│                                                     │
│                    [Logo pequeño]                   │
│                                                     │
│         Vibe Engineering                            │
│         IA en todo el ciclo de desarrollo           │
│                                                     │
│         [Get Started]  [Ver metodología]            │
│                                                     │
│         ▲ ~ npx create-next-app (terminal mock)     │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### Assets Requeridos

- [ ] Logo Veloxia en blanco (SVG)
- [ ] Logo Veloxia en negro para fondos claros (SVG)
- [ ] Iconos en línea (Lucide o similar)
- [ ] Ilustraciones abstractas opcionales (estilo Vercel spheres)

---

## Referencias de Inspiración

- **nextjs.org** — Hero centrado, cards de features, showcase de empresas
- **vercel.com** — Claridad en propuesta de valor, gradientes sutiles
- **linear.app** — Animaciones elegantes, alto contraste
- **resend.com** — Simplicidad extrema

---

*Documento vivo — Última actualización: Diciembre 2024*
