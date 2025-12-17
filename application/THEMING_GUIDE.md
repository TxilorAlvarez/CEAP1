# Sistema Multi-Tenancy para Academias de Conducción

## 🎨 Sistema de Temas Personalizable

El sistema está diseñado para ser vendido a múltiples academias de conducción, cada una con su propia identidad visual.

### 📁 Estructura de Archivos

```
application/
├── config/
│   └── themes.ts          # Configuración de temas
├── hooks/
│   └── useTheme.ts        # Hook para usar temas
└── public/
    └── logos/
        ├── logo_motorland.png
        └── logo_[academia].png
```

### 🔧 Cómo Cambiar de Academia/Tema

**1. Agregar nuevo tema en `config/themes.ts`:**

\`\`\`typescript
export const themes: Record<string, ThemeConfig> = {
  motorland: {
    name: 'motorland',
    displayName: 'C.E.A Motorland',
    logo: '/logos/logo_motorland.png',
    colors: {
      primary: '#F59E0B',        // Color principal
      primaryDark: '#D97706',    // Variante oscura
      secondary: '#1F2937',      // Color secundario
      accent: '#FBBF24',         // Color de acento
      gradientStart: '#F59E0B',
      gradientMiddle: '#FBBF24',
      gradientEnd: '#FCD34D',
    },
  },
  
  // Agregar nueva academia aquí:
  tuAcademia: {
    name: 'tuAcademia',
    displayName: 'Tu Academia S.A.S',
    logo: '/logos/logo_tuacademia.png',
    colors: {
      primary: '#...',
      // ... más colores
    },
  },
};
\`\`\`

**2. Cambiar academia activa:**

En `config/themes.ts`, cambia la constante:

\`\`\`typescript
export const CURRENT_THEME: keyof typeof themes = 'motorland'; // Cambiar aquí
\`\`\`

**3. Agregar logo:**

Coloca el logo de la academia en:
\`\`\`
public/logos/logo_[nombre].png
\`\`\`

### 🎨 Temas Actuales

#### Motorland (Activo)
- **Colores:** Negro, Blanco, Amarillo (#F59E0B)
- **Logo:** C.E.A Motorland con escudo
- **Estilo:** Moderno y deportivo

#### CEAPI (Ejemplo)
- **Colores:** Índigo, Púrpura, Rosa
- **Tema por defecto para demos**

### 🚀 Variables CSS Disponibles

El sistema usa variables CSS que se actualizan automáticamente:

\`\`\`css
--auth-primary        /* Color principal botones y enlaces */
--auth-primary-dark   /* Hover states */
--auth-secondary      /* Color secundario */
--auth-accent         /* Acentos y destacados */
--gradient-start      /* Inicio del gradiente */
--gradient-middle     /* Medio del gradiente */
--gradient-end        /* Fin del gradiente */
\`\`\`

### 🎯 Componentes que usan el tema

Todos estos componentes se adaptan automáticamente:

- ✅ Vistas de autenticación (Login, Register, etc.)
- ✅ Dashboards (Admin, Instructor, Asesor, Alumno)
- ✅ Botones y componentes UI
- ✅ Gradientes de fondo
- ✅ Logos en header

### 💼 Para Vender a Nueva Academia

1. Toma los colores corporativos de la academia
2. Convierte a valores HEX o Tailwind
3. Agrega el logo en `public/logos/`
4. Crea nueva entrada en `themes.ts`
5. Cambia `CURRENT_THEME` al nombre de la academia
6. ¡Listo! El sistema se adapta automáticamente

### 📝 Ejemplo: Agregar Academia "AutoEscuela Pro"

\`\`\`typescript
// En config/themes.ts

autoescuelaPro: {
  name: 'autoescuelaPro',
  displayName: 'AutoEscuela Pro',
  logo: '/logos/logo_autoescuelapro.png',
  colors: {
    primary: '#3B82F6',      // azul
    primaryDark: '#2563EB',
    secondary: '#10B981',     // verde
    accent: '#8B5CF6',        // púrpura
    gradientStart: '#3B82F6',
    gradientMiddle: '#10B981',
    gradientEnd: '#8B5CF6',
  },
},

// Cambiar tema activo:
export const CURRENT_THEME = 'autoescuelaPro';
\`\`\`

### 🔮 Próximas Mejoras

- [ ] Cambio de tema desde panel de administrador
- [ ] Base de datos de configuraciones
- [ ] Múltiples sub-dominios con temas diferentes
- [ ] Editor visual de colores

---

**Tema Actual:** Motorland  
**Colores:** Negro (#1F2937), Amarillo (#F59E0B), Blanco  
**Estado:** ✅ Activo y funcionando

