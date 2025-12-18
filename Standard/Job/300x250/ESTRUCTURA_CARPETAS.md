# Estructura de Carpetas - Banner 300x250

Este documento describe la estructura de carpetas del proyecto de banner HTML5 generado con **generator-craft-banner v4**.

---

## 📁 Estructura General

```
300x250/
├── dist/               # Carpeta de distribución (generada automáticamente)
├── sass/               # Archivos de estilos SASS
├── script/             # Scripts de configuración
├── src/                # Código fuente del banner
├── tests/              # Pruebas automatizadas
├── gulpfile.js         # Configuración de tareas Gulp
├── package.json        # Dependencias del proyecto
├── README.md           # Documentación de uso
└── 300x250.jpg/zip     # Preview y archivo comprimido final
```

---

## 📂 Descripción de Carpetas

### `/src` - Código Fuente

Contiene todos los archivos fuente del banner que se editarán durante el desarrollo.

#### `/src/sprites` ⭐
**¿Qué es?** Carpeta donde se colocan imágenes PNG individuales que se combinan automáticamente en un sprite sheet.

**Propósito:** 
- Optimizar el rendimiento del banner combinando múltiples imágenes pequeñas en una sola imagen
- Reducir el número de peticiones HTTP
- Generar automáticamente el archivo `sprite.png` y su CSS correspondiente

**Contenido actual:**
- `cta.png` - Botón de llamado a la acción
- `cta_logo.png` - Logo del CTA
- `cta_over.png` - Estado hover del CTA
- `ef_logo.png` - Logo de efecto
- `ef_txt.png` - Texto de efecto

**Proceso automático:**
1. Las imágenes en `/src/sprites/*.png` se procesan con `gulp.spritesmith`
2. Se genera automáticamente `/src/img/sprite.png` (sprite sheet combinado)
3. Se genera automáticamente `/src/css/sprite.css` (coordenadas CSS para cada sprite)
4. Puedes usar las clases CSS generadas en tu HTML para mostrar cada sprite

**Comando para regenerar sprites:**
```bash
gulp sprite
```

#### `/src/img`
**Propósito:** Imágenes estáticas del banner (fondos, elementos visuales, etc.)

**Contenido actual:**
- `bkg.jpg` - Fondo principal
- `bkg_text_a.png`, `bkg_text_b.png`, `bkg_text_c.png` - Textos de fondo
- `man.png` - Imagen del personaje
- `white_txt_a.png`, `white_txt_b.png`, `white_txt_c.png` - Textos blancos
- `sprite.png` - **Generado automáticamente** desde `/src/sprites`

#### `/src/overlays`
**Propósito:** Imágenes de overlay que se superponen sobre el banner

**Contenido actual:**
- `f1.png`, `f2.png`, `f3.png` - Frames o capas de overlay

#### `/src/js`
**Propósito:** Código JavaScript del banner

**Contenido:**
- `index.js` - Lógica principal de animación y funcionalidad del banner

#### `/src/css`
**Propósito:** Archivos CSS compilados (generados automáticamente desde SASS)

**Contenido:**
- `reset.css` - Reset de estilos base
- `styles.css` - Estilos principales del banner
- `sprite.css` - **Generado automáticamente** con coordenadas de sprites
- `isi.css` - Estilos adicionales

> **⚠️ Importante:** No edites estos archivos directamente. Edita los archivos SASS en `/sass/`.

#### `/src/index.html`
**Propósito:** Archivo HTML principal del banner

---

### `/sass` - Estilos Fuente

**Propósito:** Archivos SASS/SCSS que se compilan a CSS

**Contenido:**
- `reset.scss` - Reset de estilos
- `styles.scss` - Estilos principales del banner en SASS

**Importante:** Cualquier cambio en estos archivos se compila automáticamente cuando ejecutas `gulp` en modo desarrollo.

---

### `/script` - Scripts de Configuración

**Propósito:** Scripts auxiliares para configuración del proyecto

**Contenido:**
- `bootstrap` - Script de inicialización
- `server` - Configuración del servidor local
- `setup` - Script de configuración

---

### `/dist` - Distribución

**Propósito:** Carpeta generada automáticamente con los archivos optimizados y minificados para producción

**Generación:** Se crea cuando ejecutas `gulp build`

**Contenido:**
- HTML, CSS y JS minificados e inline
- Imágenes comprimidas y optimizadas
- Archivos listos para publicación

> **⚠️ No editar:** Esta carpeta se sobrescribe cada vez que ejecutas el build.

---

### `/tests` - Pruebas

**Propósito:** Tests automatizados que validan el banner

**Validaciones incluidas:**
1. El archivo ZIP debe estar bajo el peso (k weight) configurado
2. Las dimensiones de la imagen estática coinciden con las dimensiones del creativo
3. Todos los assets en dist están referenciados al menos una vez
4. Hay menos de 15 assets totales
5. No hay llamadas HTTP, solo HTTPS

---

## 🔧 Comandos Principales

### Desarrollo
```bash
gulp
```
- Inicia servidor local en http://localhost:8000
- Compila SASS a CSS automáticamente
- Recarga automática al detectar cambios
- Genera sprites automáticamente cuando cambias archivos en `/src/sprites`

### Build de Producción
```bash
gulp build
```
- Limpia carpeta `/dist`
- Minifica y concatena archivos
- Comprime imágenes
- Genera el archivo `300x250.zip`
- Ejecuta tests automáticos

### Generar Sprites
```bash
gulp sprite
```
- Procesa todas las imágenes en `/src/sprites/*.png`
- Genera `/src/img/sprite.png`
- Genera `/src/css/sprite.css`

---

## 🎨 Flujo de Trabajo con Sprites

1. **Agregar una nueva imagen al sprite:**
   - Coloca tu imagen PNG en `/src/sprites/`
   - El nombre del archivo se usará como nombre de clase CSS

2. **Desarrollo activo:**
   - Ejecuta `gulp`
   - La tarea observará cambios en `/src/sprites/*.png`
   - Al agregar/modificar sprites, se regeneran automáticamente

3. **Usar sprites en HTML:**
   ```html
   <!-- Ejemplo: usar cta.png del sprite -->
   <div class="icon-cta"></div>
   ```

4. **CSS generado automáticamente:**
   ```css
   .icon-cta {
     background-image: url(../img/sprite.png);
     background-position: -0px -0px;
     width: 100px;
     height: 50px;
   }
   ```

---

## 📦 Archivos de Configuración

- **`gulpfile.js`** - Configuración de todas las tareas de Gulp (compilación, sprites, build, etc.)
- **`package.json`** - Dependencias y scripts del proyecto
- **`package-lock.json`** - Versiones exactas de dependencias instaladas

---

## 🔍 Información Adicional

**Versión:** generator-craft-banner v4  
**Generador:** Skynn by CraftWW  
**Node Version:** 14  
**Build System:** Gulp 4

---

## ⚡ Resumen Rápido

| Carpeta | Editable | Propósito | Auto-generado |
|---------|----------|-----------|----------------|
| `/src/sprites` | ✅ Sí | Imágenes individuales para sprite sheet | ❌ No |
| `/src/img` | ✅ Sí | Imágenes del banner | ⚠️ sprite.png sí |
| `/src/js` | ✅ Sí | JavaScript del banner | ❌ No |
| `/src/css` | ❌ No | CSS compilado | ✅ Sí (desde SASS) |
| `/sass` | ✅ Sí | SASS/SCSS fuente | ❌ No |
| `/dist` | ❌ No | Build de producción | ✅ Sí (con gulp build) |
| `/tests` | ✅ Sí | Tests automatizados | ❌ No |


### Comandos relacionados:
```bash
# Regenerar sprites manualmente
gulp sprite
# En modo desarrollo (auto-regenera al detectar cambios)
gulp
```