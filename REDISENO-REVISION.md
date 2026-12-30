# PRAK Ingenieros — rediseño visual

## Cambios incluidos
- Nuevo lenguaje visual para el home: verde profundo, marfil y acentos dorados apagados, siguiendo la referencia aprobada.
- Hero cinematográfico con imagen original generada para PRAK (`public/prak-hero-golden-hour.png`), titular y CTA en HTML para conservar accesibilidad y capacidad de edición.
- Header adaptable con navegación de servicios, menú móvil y transición al hacer scroll.
- Secciones de servicios, organizaciones y proyectos reorganizadas con animaciones moderadas.
- Footer y botón de volver arriba adaptados a la paleta.
- Se conservan las rutas de servicios y el formulario de contacto existente.

## Verificaciones realizadas
- Se revisó la estructura de rutas `app/servicios/*` y se conservaron las páginas existentes.
- Se verificaron las referencias locales a imágenes en los componentes; no se encontraron referencias rotas.
- Se confirmó que el formulario de contacto mantiene su endpoint y flujo de envío original.
- Se mantuvieron las dependencias existentes; no se agregaron paquetes.

## Verificación pendiente antes de publicar
No fue posible completar `npm ci` en el entorno de trabajo: la descarga de dependencias agotó el tiempo disponible y el modo offline indicó que faltaba al menos un paquete en caché. Por esa razón, no se puede certificar desde este entorno una compilación de producción (`npm run build`). Antes de publicar, ejecutar en un entorno con acceso al registro npm:

```bash
npm ci
npm run build
```

Corregir cualquier error de compilación antes de desplegar en Netlify. Después revisar el sitio desplegado en móvil y escritorio, en particular navegación, anclas y envío del formulario.

## Pendientes de contenido que requieren confirmación del propietario
- El enlace de política de privacidad del formulario original está configurado como `#`; debe apuntar a la política publicada antes de lanzar campañas o recopilar datos.
- Los textos y estados de proyectos se conservaron a partir de la información del proyecto recibido; confirmar que siguen vigentes y que pueden publicarse.
- Confirmar que las cifras de 7 organizaciones y 14 proyectos continúan siendo correctas.
