# 🎨 Sistema de Diseño - Kusiaventuras

## Paleta de Colores

### Colores Principales
- **Navy (Brand Primary)**: `#003468` - Botones, enlaces, elementos destacados
- **Negro Profundo**: Fondos oscuros para secciones premium
- **Blanco**: Fondos informativos, contenedores sobre oscuros

### Colores de Acento
- **Dorado (Gold)**: `amber-500` - Uso mínimo y estratégico para lujo
- **Verde WhatsApp**: `#25D366` - Exclusivo para CTAs de contacto directo

### Colores de Texto
- **Texto Principal**: `gray-900` / `gray-700` (gris oscuro)
- **Texto Secundario**: `gray-600` / `gray-500` (gris medio)
- **Texto sobre Oscuro**: `white`

---

## 🧱 Estructura y Layout

### Contenedores
```tsx
// Contenedor principal centrado
className="container-luxury"

// Sección con padding estándar
className="section-padding"

// Sección con padding reducido
className="section-padding-sm"
```

### Fondos de Secciones
```tsx
// Alternar según el contenido:
className="section-light"        // Fondo blanco (info)
className="section-dark"         // Fondo oscuro degradado (premium)
className="section-gray"         // Fondo gris claro (alternativo)

// Contenedor blanco sobre fondo oscuro
className="container-white-card"
```

---

## 📝 Tipografía

### Títulos (Display)
```tsx
className="text-display-xl"      // Hero (4xl-7xl)
className="text-display-lg"      // Títulos grandes (3xl-5xl)
className="text-display-md"      // Títulos medios (2xl-4xl)
className="text-display-sm"      // Títulos pequeños (xl-3xl)

// Títulos en mayúsculas para secciones premium
className="title-uppercase"
```

### Cuerpo de Texto
```tsx
className="text-body-lg"         // Texto grande (lg-xl)
className="text-body"            // Texto estándar (base)
className="text-body-sm"         // Texto pequeño (sm)
```

---

## 🖱️ Botones

### Botón Primario (Navy)
```tsx
className="btn-primary"
// Hover: cambia a dorado
```

### Botón Secundario (Outline)
```tsx
className="btn-outline"
// Hover: relleno Navy
```

### Botón WhatsApp
```tsx
className="btn-whatsapp"
// Uso exclusivo para contacto directo
```

### Link Simple
```tsx
className="btn-link"
```

---

## 🖼️ Cards y Overlays

### Cards
```tsx
// Card básica (fondos claros)
className="card-luxury"

// Card premium (fondos oscuros)
className="card-premium-dark"
```

### Overlays
```tsx
// Hero overlay (40% negro)
className="hero-overlay"

// Overlay para imágenes en cards
className="image-overlay"

// Overlay con efecto hover
className="image-overlay-hover"
```

---

## 🎯 Navegación

### Links de Navegación
```tsx
className="nav-link"
// Incluye underline animado al hover
```

---

## ✨ Elementos Decorativos

### Líneas Separadoras
```tsx
className="divider-gold"         // Línea dorada con degradado
className="divider-gold-solid"   // Línea dorada sólida
className="divider-navy"         // Línea Navy
```

### Badges
```tsx
className="badge-premium"        // Badge dorado para destacar
```

---

## 🌈 Gradientes

```tsx
className="luxury-gradient"      // Degradado Navy
className="dark-gradient"        // Degradado negro
className="light-gradient"       // Degradado gris claro
```

---

## 🎬 Efectos y Animaciones

### Efectos de Hover
```tsx
// Zoom en imágenes
className="zoom-on-hover"

// Elevación suave
className="elevate-on-hover"
```

### Animaciones de Entrada
```tsx
className="animate-fade-in"
className="animate-fade-in-up"
className="animate-slide-in-left"
```

---

## 📱 Guía de Uso por Sección

### Header
- Fondo: `bg-white`
- Texto: `text-gray-700`
- Logo: `text-[#003468]`
- Sticky: `fixed top-0`
- Transiciones suaves

### Hero
- Imagen: pantalla completa
- Overlay: `hero-overlay` (40% negro)
- Título: `text-display-xl text-white`
- CTA: `btn-primary`

### Secciones de Contenido
- Alternar: `section-light` y `section-dark`
- Títulos: `title-uppercase` para premium
- Separadores: `divider-gold` para acentos

### Carruseles y Tours
- Fondo: `section-dark`
- Cards: Imágenes con `image-overlay-hover`
- Botones: `btn-primary`

### CTAs
- Principal: `btn-primary` (Navy → Dorado hover)
- WhatsApp: `btn-whatsapp` (Verde)
- Secundario: `btn-outline`

---

## 🎯 Principios de Diseño

1. **Consistencia**: Usar clases del sistema en lugar de estilos custom
2. **Alternancia**: Fondos claros/oscuros para separar secciones
3. **Jerarquía**: Títulos grandes, espaciado generoso
4. **Minimalismo**: Dorado usado con moderación
5. **Transiciones**: Siempre suaves y elegantes (300-500ms)
6. **Responsive**: Mobile-first, una columna en móvil
7. **Elegancia**: Bordes redondeados, sombras sutiles, padding generoso

---

## ⚡ Ejemplo Completo de Sección

```tsx
<section className="section-padding section-dark">
  <div className="container-luxury">
    
    {/* Título */}
    <div className="text-center mb-16">
      <h2 className="text-display-md text-white title-uppercase mb-4">
        Título de la Sección
      </h2>
      <div className="divider-gold mt-6"></div>
    </div>

    {/* Contenedor Blanco */}
    <div className="container-white-card p-12">
      
      {/* Grid de Cards */}
      <div className="grid md:grid-cols-3 gap-8">
        <div className="card-luxury p-6">
          <h3 className="text-display-sm mb-4">Card Título</h3>
          <p className="text-body text-gray-600">Contenido...</p>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center mt-12">
        <button className="btn-primary">
          Acción Principal
        </button>
      </div>
    </div>

  </div>
</section>
```

---

**Última actualización**: Enero 2026
**Versión**: 1.0
