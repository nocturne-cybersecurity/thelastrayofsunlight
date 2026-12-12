# The Last Ray of Sunlight

Aventura espacial de acción y supervivencia en 3D que se juega directamente en el navegador. Explora distintos planetas, combate criaturas alienígenas, reúne chatarra y busca la forma de continuar tu viaje.

**Jugar:** [thelastrayofsunlight.vercel.app](https://thelastrayofsunlight.vercel.app/)

## Ejecutar localmente

El juego carga archivos 3D y texturas desde el proyecto, así que conviene abrirlo mediante un servidor web local en lugar de abrir `index.html` directamente.

1. Instala Python 3 si aún no está instalado.
2. Desde la carpeta del proyecto, inicia un servidor:

   ```bash
   python3 -m http.server 8000
   ```

3. Abre [http://localhost:8000](http://localhost:8000) en un navegador moderno.

Se requiere conexión a internet para cargar Three.js y la fuente web desde sus CDN.

## Controles

| Tecla o acción | Función |
| --- | --- |
| `W` `A` `S` `D` | Moverse |
| `Shift` | Correr |
| `Espacio` | Saltar |
| Ratón | Mirar y disparar |
| Clic derecho | Apuntar |
| `E` | Interactuar |
| `R` | Recargar |
| `Q` | Cambiar de arma |
| `Tab` | Abrir inventario |
| `M` | Abrir mapa |
| `L` | Cambiar idioma |
| `Esc` | Pausar |

## Contenido

- Exploración de planetas con escenarios, vegetación, estructuras y criaturas diferentes.
- Combate con varias armas y enemigos de distintos tamaños.
- Chatarra que se obtiene al derrotar enemigos y se puede usar en el comerciante.
- Ajustes de volumen, sensibilidad, calidad gráfica, idioma y dificultad.
- Efectos de sonido, modelos 3D y texturas locales.

## Archivos principales

- `index.html`: interfaz, metadatos para buscadores y vista previa al compartir.
- `game.js`: lógica del juego.
- `styles.css`: estilos de la interfaz.
- `models/`, `Textures/`, `tree_textures/` y `sounds/`: recursos del juego.
- `juego-og.jpg`: imagen Open Graph para compartir el juego.
- `sitemap.xml` y `robots.txt`: archivos para buscadores.
