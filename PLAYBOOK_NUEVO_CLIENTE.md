# Playbook: Creación de Landing Page para Nuevo Cliente (Base Maquita. Art + Google Stitch)

Este documento resume el flujo completo para crear, optimizar, desplegar e indexar la landing page de un nuevo cliente usando la arquitectura de **Maquita. Art** (**POO, SOLID, DRY**, **Modal Quick View**, **100% conversión a WhatsApp**) y adaptándola a una nueva línea gráfica / paleta de colores exportada desde **Google Stitch**.

---

## Paso 1: Recopilación de Marca y Activos
Antes de escribir código, reúne del cliente:
1. **Plantilla de Google Stitch**: HTML/CSS con la paleta de colores (`tailwind.config`), tipografías y tokens de diseño.
2. **Logo oficial** (para Header, Footer y Favicon).
3. **Redes sociales** (Instagram / Facebook) para extraer:
   - Biografía, años de experiencia, ubicación y número de WhatsApp.
   - Fotos reales de productos (en HD o capturas limpias sin interfaz de red social) y videos del taller (en formato vertical `9:16` si son Reels).
4. **Datos del fundador/a** (nombre completo y foto para la sección `#nosotros`).

---

## Paso 2: Estructura del Proyecto (Carpeta Nueva)
Crea una carpeta dedicada para el cliente con esta estructura:
```text
Landing Page <NombreCliente>/
├── index.html
├── robots.txt
├── sitemap.xml
├── firebase.json
├── .firebaserc
├── google<verification>.html
├── images/
│   ├── logo-<cliente>.jpg
│   ├── hero-<cliente>.jpg
│   ├── artesana-<nombre>.jpg
│   └── prod-*.jpg
├── video/
│   └── taller.mp4
└── js/
    ├── config.js                  # Single Source of Truth (productos, precios ref., WhatsApp)
    ├── WhatsAppLinkBuilder.js     # SRP: Construcción de enlaces wa.me codificados
    ├── QuickViewModal.js          # SRP: Modal de Vista Rápida sin checkout ni carrito
    ├── CatalogController.js       # SRP + DRY: Renderizado y filtros por categoría
    ├── CustomInquiryController.js # SRP: Constructor de consultas a medida por WhatsApp
    ├── MobileMenuController.js    # SRP: Menú móvil
    └── app.js                     # DIP: Composición e inyección de dependencias
```

---

## Paso 3: Adaptación Visual y Multimedia
1. **Paleta y Tipografía**: Mantén intacto el `tailwind.config` y las clases/tokens de la plantilla de **Google Stitch** del nuevo cliente.
2. **Imágenes en HD**:
   - Descarga las fotos originales en HD (o recorta limpiamente cualquier borde de captura y reescala a `1080px` de ancho).
   - Si falta una foto editorial (ej. retrato en taller), genérala con estilo de estudio coherente con la paleta del cliente.
3. **Video Vertical**: Si el cliente tiene un Reel/TikTok, intégralo en `aspect-[9/16] max-w-xs sm:max-w-sm` para respetar su formato vertical.
4. **Catálogo con Vista Rápida (Sin Checkout)**:
   - Muestra categoría, título, precio referencial (`Desde S/ ...`), botón **Vista rápida** (abre `#quick-view-modal`) y botón **Pedir por WhatsApp**.
   - Todo botón de acción debe derivar a `https://wa.me/<telefono>?text=...`.
5. **Sección `#nosotros`**: Incluye foto, nombre completo, trayectoria y botón directo a WhatsApp.

---

## Paso 4: SEO, Favicon y Open Graph (Muesca de WhatsApp)
En el `<head>` de `index.html`:
- **Favicon**: `<link rel="icon" type="image/jpeg" href="./images/logo-<cliente>.jpg">`
- **SEO**: `title`, `meta description`, `meta keywords`, `meta robots="index, follow"`, `link rel="canonical"`.
- **Open Graph / Twitter Card** (para que al compartir el link por WhatsApp aparezca la tarjeta con imagen y descripción):
  - `og:type`, `og:url`, `og:title`, `og:description`, `og:image`, `og:locale="es_PE"`.
- Crear `robots.txt` y `sitemap.xml` apuntando a la URL final de producción.

---

## Paso 5: GitHub y Firebase Hosting
1. **Crear repositorio en GitHub** y vincularlo:
   ```powershell
   cd "Landing Page <NombreCliente>"
   git init
   git remote add origin https://github.com/<usuario>/<repo>.git
   git add .
   git commit -m "Landing Page <NombreCliente> inicial"
   git branch -M main
   git push -u origin main
   ```
2. **Configurar Firebase Hosting** (`.firebaserc` con el ID del proyecto y `firebase.json` con `"public": "."`):
   ```powershell
   firebase login --reauth
   firebase deploy --only hosting
   ```

---

## Paso 6: Indexación en Google Search Console
1. Entrar a **Google Search Console** y elegir **"Prefijo de la URL"** (ej. `https://<proyecto>.web.app/`).
2. Verificar la propiedad descargando el archivo `google*.html` en la raíz del proyecto y ejecutando `firebase deploy --only hosting`.
3. Presionar **VERIFICAR**.
4. Ir a **Sitemaps** en el menú izquierdo y enviar `sitemap.xml`.
5. Ir a **Inspección de URLs**, pegar la URL principal y hacer clic en **SOLICITAR INDEXACIÓN**.
6. Comprobar en Google buscando: `site:<proyecto>.web.app`.

---

## Prompt listo para copiar en otro chat
> *"Vamos a crear una landing page para un nuevo cliente siguiendo exactamente el playbook en `Landing Page Maquita Art/PLAYBOOK_NUEVO_CLIENTE.md`. Te paso la plantilla de Google Stitch con la línea gráfica y paleta de colores, y los datos/imágenes del cliente. Usa la misma arquitectura POO, SOLID/DRY, modal de Vista Rápida sin checkout, todo derivando a WhatsApp, SEO + Open Graph + Favicon, y déjalo listo para Firebase Hosting y GitHub."*
