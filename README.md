# Sad-Rami — Sitio Web del Spa

## Descripcion

**Sad-Rami** es el sitio web oficial del Spa Sad-Rami, ubicado en El Pueblito, Corregidora, Queretaro. El sitio fue construido para presentar los servicios, promociones y datos de contacto del spa de forma elegante y accesible desde cualquier dispositivo.

El proyecto es un sitio estatico de **3 paginas** disenado con estetica de spa premium: paleta de colores lavanda, tipografia Cinzel/Playfair Display y animaciones suaves para transmitir calma y confianza.

---

## Stack Tecnologico

| Tecnologia | Uso |
|---|---|
| **HTML5** | Estructura y contenido de las paginas |
| **CSS3** | Estilos, animaciones, diseno responsivo |
| **JavaScript (Vanilla JS)** | Interactividad: scroll, menu movil, formulario |
| **Google Fonts** | Tipografias `Cinzel` y `Playfair Display` |
| **Google Maps Embed** | Mapa interactivo en la pagina de contacto |

> Sin frameworks ni dependencias externas. El sitio carga rapido y funciona en cualquier navegador moderno.

---

## Estructura de Carpetas

```
sad-rami/
|
+-- index.html          -> Pagina de inicio (Hero, Sobre nosotros, Galeria)
+-- masajes.html        -> Catalogo completo de servicios y paquetes
+-- contacto.html       -> Informacion de contacto y mapa
|
+-- style.css           -> Todos los estilos del sitio (variables, header, cards, responsive)
+-- script.js           -> Toda la logica interactiva del sitio
|
+-- Imagenes/           -> Carpeta con todos los recursos visuales
    +-- logo.webp
    +-- Spa.webp
    +-- Facebook_Logo_(2019).webp
    +-- Instagram_icon.webp
    +-- WhatsApp_icon.webp
    +-- foto1.webp ... foto10.webp   -> Galeria de instalaciones
    +-- Mascarilla.webp
    +-- Hielo_terapia.webp
    +-- reflexiologia.webp
    +-- piedras_calientes.webp
    +-- antiestres.webp
    +-- relajante.webp
    +-- Turco.webp
    +-- sueco.webp
    +-- Shiatsu.webp
    +-- Reductivo.webp
    +-- Ventosas.webp
    +-- cuarzos.webp
    +-- chakras.webp
    +-- elementos.webp
    +-- aura.webp
```

---

## Funcionalidades Principales

- **Barra de progreso de scroll** — Indicador visual en la parte superior de la pagina.
- **Header fijo con efecto al hacer scroll** — Se compacta y aparece sombra al bajar.
- **Menu desplegable (dropdown)** — En la seccion "Masajes", con soporte para dispositivos tactiles.
- **Animaciones al hacer scroll** — Las tarjetas y secciones aparecen suavemente con IntersectionObserver.
- **Carrusel automatico de galeria** — Fotos de las instalaciones en scroll infinito (CSS puro).
- **Efectos parallax en imagenes** — Las imagenes de los servicios reaccionan al movimiento del cursor.
- **Diseno responsivo** — Adaptado para movil, tablet y escritorio.

---

## Instrucciones de Despliegue

### Infraestructura utilizada

| Servicio | Rol |
|---|---|
| **Cheapname** | Registro del dominio propio |
| **Cloudflare Pages** | Hosting y publicacion del sitio estatico |

---

### Subir o actualizar el sitio en Cloudflare Pages

El sitio se despliega arrastrando la carpeta del proyecto directamente a Cloudflare Pages (metodo manual, sin Git).

**Pasos:**

1. Iniciar sesion en [dash.cloudflare.com](https://dash.cloudflare.com).

2. En el menu lateral, navegar a **Workers & Pages** y seleccionar el proyecto Sad-Rami.

3. Ir a la pestana **Deployments** y hacer clic en **Upload assets**.

4. Arrastrar toda la carpeta del proyecto al area de carga, respetando la siguiente estructura:

```
sad-rami/
+-- index.html
+-- masajes.html
+-- contacto.html
+-- style.css
+-- script.js
+-- Imagenes/
    +-- (todas las imagenes .webp)
```

5. Confirmar la carga. Cloudflare publicara el nuevo despliegue automaticamente en segundos.

6. Verificar en el dominio que los cambios se reflejen correctamente.

---

### Dominio personalizado

El dominio fue registrado en **Cheapname** y esta conectado a Cloudflare. Los DNS apuntan a Cloudflare Pages, por lo que cualquier actualizacion publicada se refleja en el dominio sin pasos adicionales.

Si en algun momento es necesario reconectar el dominio, por ejemplo al cambiar de proyecto en Cloudflare, dirigirse a **Workers & Pages -> el proyecto -> Custom Domains** y agregar el dominio nuevamente.

---

### Consideraciones importantes

- **Sensibilidad a mayusculas en rutas:** La carpeta de recursos se llama `Imagenes` (con I mayuscula). Cloudflare Pages opera sobre Linux, que distingue entre `imagenes/` e `Imagenes/`. Una discrepancia en el nombre causara que las imagenes no carguen en produccion.
- **Formato de imagenes:** Los archivos `.webp` ya estan optimizados para web. No deben convertirse a otro formato.
- **Sin dependencias de servidor:** El sitio no requiere base de datos ni configuracion de backend. Subir los archivos es suficiente para que el sitio funcione.

---

## Contacto del Negocio

| Canal | Detalle |
|---|---|
| Direccion | Paseos del bosque #1, El Pueblito, Corregidora, Queretaro |
| Telefono / WhatsApp | +52 442 107 1416 |
| Correo electronico | sadrami.spa@gmail.com |
| Facebook | [facebook.com/sad-rami](https://www.facebook.com/profile.php?id=61587048038058) |
| Instagram | [instagram.com/sad_rami_](https://www.instagram.com/sad_rami_/) |

---

## Creditos

- **Diseno y desarrollo:** King Kunta
- 2026 Sad-Rami. Todos los derechos reservados.
