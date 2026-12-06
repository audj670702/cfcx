# CFCX · App independiente retirada

CFCX se consume bajo el modelo TVD. Este repositorio ya no publica una app de televisión, reproductores, catálogo local, manifiesto de instalación ni recursos audiovisuales.

## Superficie mínima conservada

- `index.html`: aviso y acceso a https://tvd.scad.mx/ (HUB), con redirección a los cuatro segundos. No asigna EO ni cambia cuentas.
- `service-worker.js`: actualización final para retirar cachés `cfcx-*`, desregistrarse y llevar ventanas antiguas al acceso de transición. No intercepta solicitudes ni instala una nueva app.
- `CNAME` y `.nojekyll`: mantienen cfcx.scad.mx como acceso de transición. No se ha cambiado DNS.

El navegador debe volver a conectarse para recibir el retiro. Una PWA antigua instalada no desaparece del dispositivo automáticamente; el usuario puede quitar su icono manualmente. El acceso público de transición se mantiene para no romper enlaces antiguos.

## Límites de la intervención

Se retiraron exclusivamente los archivos de la app del repositorio `audj670702/cfcx`. Permanecen sin cambios los repositorios TVD, CPC, GYM y las otras apps, el CMS, cuentas, contenidos, backend Wix, revista compartida, API de canales y señales digitales. El identificador `CFCXMonitor` dentro de TVD es una implementación local de TVD y no una dependencia de esta publicación.

No se han eliminado `cfcxRevista`, la respuesta global de `tvdCanales`, rutas HLS con segmento `/cfcx/` ni permisos CORS compartidos. Hay consumidores vigentes; no son exclusivos de esta app.

## Recuperación

El historial conserva la versión anterior completa en el commit `da339308e57bb957c5c26c224c83277b7762836f`. El retiro es una nueva revisión recuperable en Git; no se ha borrado el repositorio ni su historial.

## Comprobaciones

- Eliminación de interfaz, manifiesto, scripts, estilos, datos y activos exclusivos del despliegue CFCX.
- Limpieza de caché limitada al prefijo `cfcx-`, conservando otros nombres.
- El worker se desregistra y solo navega ventanas dentro de su propio ámbito.
- Acceso de transición sin consultas a APIs de contenido ni conexiones de video.
- Validación pública posterior de CFCX, TVD y servicios compartidos.
