# Anti-IA · sitio web

Sitio estático de **Anti-IA** (GitHub Pages): portada, política de privacidad, términos y soporte.
Inglés en la raíz (idioma principal) y español en `/es/`. Sin dependencias externas ni rastreadores.
Mismo chasis que los sitios de las otras apps (estilo apple.com), con la identidad de Anti-IA: mitad negra / mitad blanca,
azul del cursor (`#2997FF` oscuro / `#0071E3` claro) y código en JetBrains Mono.

- URL (cuando se publique): https://llcaballeroll.github.io/anti_ia_web/
- La app ya apunta a `privacy.html`, `terms.html` y `support.html` de esa URL (`lib/core/links.dart`).
- Portada: `index.html` · Privacidad: `privacy.html` · Términos: `terms.html` · Soporte: `support.html`
  (y lo mismo en `es/`). Borrar datos: `support.html#delete-data` y `es/support.html#borrar-datos`.
  `404.html` usa rutas absolutas `/anti_ia_web/…` porque GitHub Pages la sirve en cualquier ruta.
- Correo de soporte: luis.caballero1199@outlook.com.
- `css/styles.css`: todo el diseño. Mosaicos claro/oscuro, `.glow` (azul), `.versus` (violeta de la IA),
  `.split` (IDE Negro / IDE Blanco), ventana de editor `.ide` con el código del héroe (sale de
  `Gen.assignChain` del juego: `a = 4; b = a + 3; a = b * 2; print(a - b)` → `7`).
  Las capturas son verticales: `.stage` (3 teléfonos en escritorio, 1 en móvil) y galería deslizable.
- `js/site.js`: botones de tienda y aparición suave. **Cuando el juego esté publicado, pega los enlaces de las
  tiendas en `URLS.ios` y `URLS.android`.** Mientras estén vacíos, los botones salen desactivados con
  «Coming soon…» / «Muy pronto…».
- `assets/fonts/`: JetBrains Mono Regular/Bold (copiadas del juego) con su licencia `OFL.txt`.
- `assets/img/`:
  - `icon-32/180/192/512.png`: salen de `moviles/anti_ia/assets/icon/icon.png` con `sips`.
  - `shots/<en|es>-<pantalla>-<380|760>.webp`: capturas del simulador iPhone 6.9" (1320×2868) de
    `moviles/anti_ia/capturas/ios-iphone-6.9/<en-US|es-MX>/`, convertidas con `cwebp -q 82 -resize <ancho> 0`.
    Pantallas: `home`, `level`, `versus`, `compile`, `hotfix`, `daily`, `rank`, `levels`.
  - `og-image.jpg` (1200×630): ícono + nombre + capturas de VS IA y de un nivel (Pillow).
- `robots.txt` y `sitemap.xml` con todas las páginas en inglés y español.
- `app-ads.txt` **no va aquí**: vive en la raíz `llcaballeroll.github.io` (misma cuenta de AdMob que las otras apps).
