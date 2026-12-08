# Pruebas

Entorno usado (diciembre de 2026): `node --test`; WebKit de Playwright en Windows emulando iPhone SE,
15 y 15 Pro Max; Navidrome **simulado** (`tools/mock-server.js`); Sonaris Listen original en local.
**Sin iPhone físico y sin Navidrome real.** El WebKit de Windows no es Safari de iOS y no reproduce FLAC.

| # | Prueba | Comprobado en simulación | Pendiente en iPhone real |
| --- | --- | --- | --- |
| 1 | Instalación PWA | Manifiesto, iconos y archivos (automática) | Añadir a inicio, icono, splash, áreas seguras |
| 2 | Inicio de sesión | Sí, y restauración tras recargar | Dentro de la app instalada |
| 3 | Conexión con Navidrome | Solo simulado | Servidor real, HTTPS y CORS |
| 4 | FLAC en Wi-Fi | Se pide el original (`format=raw`) | Que suene y se pueda avanzar |
| 5 | AAC con datos móviles | Se pide AAC y suena | AAC transcodificado real en Safari, duración y avance |
| 6 | Cambio de red a mitad de canción | Lógica de redes y cambio manual (automática) | Pasar de Wi-Fi a datos y volver |
| 7 | Pantalla bloqueada | No | Varias canciones seguidas con la pantalla apagada |
| 8 | Usando otra app | No | Igual, y una llamada o auriculares desconectados |
| 9 | Controles de iOS | Se publica la metadata | Carátula, play/pausa, anterior/siguiente, avance |
| 10 | Temporizador | Sí: plazo, cancelar, fin de canción (automática y navegador) | 15 min reales |
| 11 | Temporizador bloqueado | Solo la lógica con temporizadores suspendidos | Imprescindible |
| 12 | Cola | Sí | Gestos y comodidad táctil |
| 13 | Letras sincronizadas | Carga y sincronización (automática y navegador) | Desplazamiento en pantalla |
| 14 | Social y Ritmo | Sí, dos usuarios: amistad y sala sincronizada | Ritmo con el iPhone bloqueado |
| 15 | Escuchas y Wrapped | Escucha registrada; desbloqueo e historias (sin datos del año); lógica con datos (automática) | Audio de las historias y compartir tarjeta |

## Opus largo (más de una hora)
Fallo visto en un iPhone: «No se pudo reproducir: The operation was aborted». La corrección solo está
probada de forma automática. Por probar en el iPhone: reproducir ese Opus, pausar 30 minutos y reanudar;
avanzar hasta cerca del final; dejar que venza el temporizador con la pantalla apagada y pulsar
reproducir; repetir en modo AAC.

## Letra, posición, calidad y relevo
En WebKit emulando iPhone 15, con Navidrome simulado: posición en álbumes, playlist y búsqueda (en álbumes
también tras recargar), subir arriba al tocar la sección, letra al abrir y aviso al pasar a AAC. El relevo
y los reintentos, solo con pruebas automáticas.
En la misma emulación: cada pestaña conserva la playlist o el álbum abiertos.
La vista de portada con versos, en la misma emulación (iPhone SE y 15).
Por probar en el iPhone: abrir el reproductor y cerrarlo deslizando; volver a una lista larga y a
«Álbumes», también tras cerrar la app; cambiar de calidad a mitad de canción; un Opus en modo AAC; y
varias canciones con la pantalla apagada, en FLAC y en AAC, con y sin «repetir».

## Añadir canciones y ordenar
En WebKit con Navidrome simulado; el arrastre, solo con ratón. Por probar en el iPhone y con Navidrome
real, primero en una playlist de prueba: arrastrar con el dedo y avanzar en los bordes; guardar el orden y
comprobar que se conservan nombre, descripción y visibilidad; escribir con el teclado abierto en «Añadir
canciones» y al crear o editar; y una lista con archivos desaparecidos.

También quedan por probar los gestos de deslizar y la actualización de la app instalada.

## Cómo probar en tu iPhone
Instala la app, reproduce un álbum FLAC, bloquea el teléfono y deja pasar tres canciones; cambia a AAC y
repite; activa el temporizador de 15 minutos con la pantalla apagada; desactiva el Wi-Fi a mitad de una
canción. Anota la versión de iOS en cada fallo.

## Compartir fragmento de letra
En WebKit emulando iPhone 14, con Navidrome y letra simulados: menú, selección, los estilos y formatos,
caracteres especiales, letra sin sincronizar o ausente y que la música siga. El menú de compartir se
sustituyó por un doble. Por probar en el iPhone: que se abra el menú real, compartir en Instagram y
WhatsApp, «Guardar imagen» y que la portada del servidor real salga en la tarjeta.
