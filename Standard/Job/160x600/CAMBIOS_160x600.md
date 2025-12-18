# Cambios realizados para adaptar el banner de 300x600 a 160x600

## Fecha de adaptación
17 de diciembre de 2025

## Resumen
Se ha clonado el banner original de **300x600** y se ha adaptado a **160x600**, ajustando todas las dimensiones y posiciones de los elementos para que se visualicen correctamente en el nuevo ancho.

---

## Archivos modificados

### 1. **src/index.html**
- ✅ Título actualizado de `300x600` a `160x600`
- ✅ Meta tag `ad.size` actualizado a `width=160,height=600`

### 2. **src/css/styles.css**

#### Cambios en dimensiones principales:
- **Ancho del contenedor principal**: `300px` → `160px`
  - Clases afectadas: `.abs-pos`, `#wrapper`, `#bkg`, `#overlay`, `#click_through`, `#ef_bkg`

#### Cambios en posiciones de elementos escalados:
- **`.abs-pos-retina`**: `left: -150px` → `left: -220px` (ajuste de -70px para centrar elementos en el nuevo ancho)
  - Elementos afectados: `#cta_logo`, `#cta_over`, `#ef_txt`, `#ef_logo`, `#cta`, `#man`, `#white_txt_1`, `#white_txt_2`, `#white_txt_3`, `.bkg_txt`

#### Cambios en elementos de texto de fondo:
Todos los elementos `#bkg_txt_1` a `#bkg_txt_20` tuvieron su posición `left` ajustada con **-70px adicionales** para mantener el centrado:

| Elemento | Original | Nuevo |
|----------|----------|-------|
| `#bkg_txt_1` | `-439px` | `-509px` |
| `#bkg_txt_2` | `-435px` | `-505px` |
| `#bkg_txt_3` | `-375px` | `-445px` |
| `#bkg_txt_4` | `-358px` | `-428px` |
| `#bkg_txt_5` | `-518px` | `-588px` |
| `#bkg_txt_6` | `-539px` | `-609px` |
| `#bkg_txt_7` | `-437px` | `-507px` |
| `#bkg_txt_8` | `-435px` | `-505px` |
| `#bkg_txt_9` | `-454px` | `-524px` |
| `#bkg_txt_10` | `-440px` | `-510px` |
| `#bkg_txt_11` | `-439px` | `-509px` |
| `#bkg_txt_12` | `-435px` | `-505px` |
| `#bkg_txt_13` | `-375px` | `-445px` |
| `#bkg_txt_14` | `-358px` | `-428px` |
| `#bkg_txt_15` | `-518px` | `-588px` |
| `#bkg_txt_16` | `-539px` | `-609px` |
| `#bkg_txt_17` | `-437px` | `-507px` |
| `#bkg_txt_18` | `-435px` | `-505px` |
| `#bkg_txt_19` | `-454px` | `-524px` |
| `#bkg_txt_20` | `-440px` | `-510px` |

#### Cambios en textos blancos:
| Elemento | Original | Nuevo |
|----------|----------|-------|
| `#white_txt_1` | `left: -105px` | `left: -175px` |
| `#white_txt_2` | `left: -65.5px` | `left: -135.5px` |
| `#white_txt_3` | `left: 31.5px` | `left: -38.5px` |

#### Cambios en CTA:
- **`#cta_bkg`**: `width: 300px` → `width: 160px`

### 3. **README.md**
- ✅ Título actualizado para indicar que es un banner de 160x600

---

## Fórmula de ajuste aplicada

Para adaptar las posiciones horizontales de 300px a 160px:
- **Diferencia de ancho**: 300px - 160px = 140px
- **Ajuste por lado**: 140px / 2 = 70px
- **Ajuste aplicado**: Cada posición `left` se redujo en **-70px**

---

## Próximos pasos recomendados

1. **Probar el banner localmente**:
   ```bash
   cd 160x600
   npm install
   gulp
   ```
   Luego abrir http://localhost:8000

2. **Verificar visualmente**:
   - ✅ Que todos los textos sean legibles
   - ✅ Que la imagen del hombre (`#man`) se vea correctamente posicionada
   - ✅ Que el CTA sea clickeable y visible
   - ✅ Que las animaciones funcionen correctamente

3. **Ajustes finos** (si es necesario):
   - Es posible que algunos elementos necesiten ajustes manuales adicionales según el diseño visual deseado
   - Las imágenes grandes pueden necesitar recorte o rediseño para mejor visualización en 160px

4. **Build para producción**:
   ```bash
   gulp build
   ```

---

## Notas importantes

⚠️ **Legibilidad**: Un banner de 160px es muy estrecho. Verifica que todo el texto sea legible en el nuevo tamaño.

⚠️ **Imágenes**: Las imágenes pueden verse comprimidas. Considera ajustar las imágenes fuente si es necesario.

⚠️ **Testing**: Prueba el banner en diferentes navegadores para asegurar compatibilidad.

---

## Estructura de archivos
```
160x600/
├── dist/                  # Carpeta de distribución (generada con gulp build)
├── sass/                  # Archivos SASS fuente
├── script/                # Scripts de JavaScript fuente
├── src/
│   ├── css/
│   │   └── styles.css     # ✏️ MODIFICADO
│   ├── img/               # Imágenes del banner
│   ├── js/                # JavaScript compilado
│   ├── sprites/           # Sprites del banner
│   └── index.html         # ✏️ MODIFICADO
├── gulpfile.js           # Configuración de Gulp
├── package.json          # Dependencias del proyecto
├── README.md             # ✏️ MODIFICADO
└── CAMBIOS_160x600.md    # 📄 ESTE ARCHIVO
```
