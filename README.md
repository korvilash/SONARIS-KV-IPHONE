# Sonaris KV para iPhone

PWA de [Sonaris KV](https://github.com/korvilash/SONARIS-KV) pensada solo para iPhone (Safari).
Usa tu Navidrome y tu servidor Sonaris Listen tal como están. El proyecto original no se ha modificado.

> **Estado:** probada con pruebas automáticas y con WebKit de escritorio emulando un iPhone, contra un
> Navidrome **simulado** y el Sonaris Listen real. **Todavía no se ha probado en un iPhone físico ni
> contra un Navidrome real.** Consulta [las pruebas pendientes](docs/PRUEBAS.md).

## Qué necesitas

1. Navidrome accesible por **HTTPS**.
2. Opcional: Sonaris Listen (el del proyecto original) por **HTTPS**, para estadísticas, Social, Ritmo y Wrapped.
3. Un sitio **HTTPS** donde publicar estos archivos. No hay compilación ni dependencias.

## Publicarla

Elige una opción:

- **Tu propio servidor (recomendada).** Copia `index.html`, `manifest.webmanifest`, `sw.js`, `css/`, `js/`,
  `icons/` y `assets/` a una carpeta servida por tu proxy, por ejemplo `https://tudominio/sonaris/`.

  ```nginx
  location /sonaris/ {
      alias /ruta/a/sonaris-iphone/;
      add_header Cache-Control "no-cache";
  }
  ```

- **GitHub Pages.** Settings → Pages → rama `main`, carpeta raíz. La interfaz queda pública (no contiene
  secretos); la música sigue protegida por tu usuario de Navidrome. No está activado por defecto.

## Configurar Sonaris Listen

El servidor solo acepta los orígenes web que le indiques. Añade el de la PWA (sin ruta) y reinícialo:

```sh
SONARIS_LISTEN_CORS_ORIGINS="https://tudominio"   # separa varios con comas y conserva los que ya tengas
```

Si la PWA está en el mismo dominio que Listen, no hace falta nada.

## Comprobar Navidrome

El modo AAC pide `format=aac` a Navidrome. Revisa en su administración (Transcoding) que exista una
configuración `aac` y que `ffmpeg` esté instalado. Si no existe, Navidrome puede devolver otro formato
(por ejemplo Opus). Tus archivos originales no se modifican.

## Instalar en el iPhone

1. Abre la dirección en **Safari**.
2. Toca **Compartir** → **Añadir a pantalla de inicio**.
3. Abre **Sonaris KV** desde el icono e inicia sesión (dentro de la app instalada, aunque ya lo hubieras
   hecho en Safari).

No necesita App Store ni cuenta de desarrollador de Apple.

## Ordenar la cola

Mantén pulsada la carátula o el nombre de una canción de la cola y súbela o bájala. La que suena no se mueve.

## Escuchar en la tele (AirPlay)

En el reproductor, toca **AirPlay** y elige la tele o el altavoz. Solo se envía el audio: la pantalla del iPhone no
se duplica y las escuchas se siguen registrando en el iPhone. La tele debe tener AirPlay activado y estar en la
misma Wi-Fi. Si ya sonaba una canción, se vuelve a pedir desde el mismo punto para que pase a la tele (este paso
aún no se ha probado en un iPhone real). La tele se queda en negro: la portada no se envía.

## Calidad de audio

| Modo | Qué hace |
| --- | --- |
| Máxima (por defecto) | Archivo original sin recomprimir (salvo Opus) |
| AAC 128 / 192 / 256 | Transcodificado por Navidrome |
| Automática | Original en las redes que marques como de confianza; AAC en las demás |

Las canciones en **Opus** se piden siempre convertidas a AAC (256 kbps en máxima), porque al iPhone le cuestan.
Se puede desactivar en Ajustes → «Convertir Opus a AAC». Necesita la configuración `aac` de Navidrome
(ver «Comprobar Navidrome»).

Safari **no permite detectar Wi-Fi o datos móviles**. El modo automático reconoce tu red por la IP
pública, consultando `/cdn-cgi/trace` en tu dominio (si usa Cloudflare) o una URL que indiques.
Detalles y límites en [docs/LIMITACIONES-IOS.md](docs/LIMITACIONES-IOS.md).

## Precarga de la cola

Mientras suena una canción se descargan en memoria las **3 siguientes** de la cola. Si la Wi-Fi o los datos fallan un
rato, siguen sonando. Gasta datos aunque luego las saltes; se desactiva en Ajustes → «Precargar las 3 siguientes».
No ayuda con la canción que ya está sonando a medias ni con una que acabas de elegir. Aún no se ha probado en
un iPhone real.

## Sesión y privacidad

La contraseña nunca se guarda. Si activas «Mantener la sesión en este iPhone», se guarda sin cifrar un
token de Subsonic, que equivale a una credencial hasta que cambies la contraseña. «Cerrar sesión» lo borra.

## Desarrollo

```sh
node --test                              # pruebas
node tools/mock-server.js CARPETA_MUSICA # app en :8000 y Navidrome simulado en :4533 (requiere ffmpeg)
```

Al cambiar un `js/` o `css/`, sube su `?v=` en `index.html` y `sw.js` y el nombre de `CACHE` en `sw.js`.

## Compartir un fragmento de letra
En el reproductor, menú «⋯» › «Compartir fragmento de letra»: se eligen hasta 8 versos seguidos y se crea
una tarjeta con la portada, la canción y el artista, en cuatro estilos y tres formatos (historia 9:16,
publicación 4:5 y cuadrada). Usa la letra que ya está cargada en el reproductor.
«Compartir» abre el menú de iOS, que ofrece las apps instaladas que admitan imágenes; para guardarla en
Fotos se usa «Guardar imagen» en ese mismo menú. El menú requiere abrir la app por HTTPS.
