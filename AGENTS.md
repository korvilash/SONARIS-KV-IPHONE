# Normas del proyecto

- PWA solo para iPhone. Interfaz y documentación en español.
- JavaScript sin framework ni dependencias (`var`, funciones, promesas); el orden de los scripts importa.
- El repositorio SONARIS-KV es de referencia: no se modifica desde aquí.
- La contraseña nunca se guarda ni se envía a Listen o a servicios de letras.
- Repositorio público: sin claves, tokens, direcciones privadas ni bases de datos.
- El service worker nunca cachea audio ni respuestas de API.
- No presentar como verificado en iPhone lo que solo se ha simulado.
- Antes de entregar: `node --test`. Al cambiar `js/` o `css/`, subir `?v=` y `CACHE`.
