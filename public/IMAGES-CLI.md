# Images CLI - Generador de Imagenes con Replicate AI

CLI para generacion y manipulacion de imagenes usando modelos de Replicate AI.

## Requisitos

- Bun instalado
- API key de Replicate configurada en el script

## Instalacion

Las dependencias ya estan instaladas:
```bash
bun add commander replicate
```

## Uso

Ejecutar desde la raiz del proyecto:

```bash
bun public/images.ts <comando> [opciones]
```

---

## Comandos Disponibles

### `nano` - Generacion con Google Nano Banana

Genera imagenes usando el modelo Google Nano Banana.

```bash
bun public/images.ts nano [opciones]
```

**Opciones:**
| Opcion | Descripcion | Default |
|--------|-------------|---------|
| `-p, --prompt <texto>` | Prompt de texto para la generacion | "Make the sheets in the style of the logo..." |
| `-i, --images <rutas...>` | Imagenes de entrada (URLs o rutas locales, multiples) | - |
| `-o, --output <archivo>` | Nombre del archivo de salida | `output.jpg` |

**Ejemplos:**
```bash
# Generacion basica
bun public/images.ts nano -p "Un paisaje futurista"

# Con imagenes de referencia
bun public/images.ts nano -p "Estilo artistico" -i ./foto1.jpg ./foto2.png

# Con imagen desde URL
bun public/images.ts nano -p "Mi prompt" -i https://example.com/image.jpg -o resultado.jpg
```

---

### `flux` - Generacion con Flux Kontext Pro

Genera imagenes usando Black Forest Labs Flux Kontext Pro.

```bash
bun public/images.ts flux [opciones]
```

**Opciones:**
| Opcion | Descripcion | Default |
|--------|-------------|---------|
| `-p, --prompt <texto>` | Prompt de texto | "Make the letters 3D..." |
| `-i, --input-image <ruta>` | Imagen de entrada (URL o ruta local) | - |
| `-f, --format <formato>` | Formato de salida (jpg, png) | `jpg` |
| `-a, --aspect <ratio>` | Relacion de aspecto (1:1, 16:9, 9:16, 4:3, 3:4) | `1:1` |
| `-o, --output <archivo>` | Nombre del archivo de salida | `output.jpg` |

**Ejemplos:**
```bash
# Solo texto
bun public/images.ts flux -p "Un gato espacial" -a 16:9

# Con imagen de contexto
bun public/images.ts flux -p "Transformar en arte" -i ./mi-foto.jpg -o arte.png -f png

# Formato vertical para stories
bun public/images.ts flux -p "Poster cinematico" -a 9:16 -o poster.jpg
```

---

### `remove-bg` - Remover Fondo

Elimina el fondo de una imagen usando Bria AI.

```bash
bun public/images.ts remove-bg [opciones]
```

**Opciones:**
| Opcion | Descripcion | Default |
|--------|-------------|---------|
| `-i, --image <ruta>` | Imagen de entrada (requerido) | - |
| `-o, --output <archivo>` | Nombre del archivo de salida | `no-bg.png` |

**Ejemplos:**
```bash
# Archivo local
bun public/images.ts remove-bg -i ./foto.jpg -o sin-fondo.png

# Desde URL
bun public/images.ts remove-bg -i https://example.com/foto.jpg
```

---

### `enhance` - Mejorar Resolucion

Aumenta la resolucion y calidad de una imagen usando Bria AI.

```bash
bun public/images.ts enhance [opciones]
```

**Opciones:**
| Opcion | Descripcion | Default |
|--------|-------------|---------|
| `-i, --image <ruta>` | Imagen de entrada (requerido) | - |
| `-s, --scale <numero>` | Factor de escala (2, 4, o 8) | `4` |
| `-o, --output <archivo>` | Nombre del archivo de salida | `enhanced.png` |

**Ejemplos:**
```bash
# Escalar 4x (default)
bun public/images.ts enhance -i ./foto-baja.jpg

# Escalar 8x
bun public/images.ts enhance -i ./imagen.png -s 8 -o imagen-hd.png

# Escalar 2x
bun public/images.ts enhance -i ./logo.png -s 2 -o logo-2x.png
```

---

## Notas

- Todos los archivos de salida se guardan en el directorio `public/`
- El script soporta tanto URLs como rutas de archivos locales
- Los archivos locales se suben automaticamente a Replicate antes de procesarlos
- La API key de Replicate esta hardcodeada en el script (linea 9-11)

## Modelos Utilizados

| Comando | Modelo |
|---------|--------|
| `nano` | `google/nano-banana` |
| `flux` | `black-forest-labs/flux-kontext-pro` |
| `remove-bg` | `bria/remove-background` |
| `enhance` | `bria/increase-resolution` |
