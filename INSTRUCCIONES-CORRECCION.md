PRAK INGENIEROS — PROYECTO COMPLETO CON REDISEÑO HOME

Este paquete combina el proyecto base con los archivos del rediseño V4. Conserva las rutas internas existentes (servicios y contacto) y actualiza Home, header, footer y estilos globales.

IMPORTANTE ANTES DE USAR EN GITHUB:
1. No subas este ZIP como archivo al repositorio. Extrae su contenido primero.
2. En GitHub, la página principal correcta está en app/page.tsx. No debe existir un page.tsx en la raíz del repositorio. Si existe un archivo raíz llamado page.tsx, elimínalo: es el que coincide con el error ./page.tsx del log de Netlify.
3. public/ es únicamente para recursos estáticos. Si hay public/page.tsx o public/HomeCTA.tsx, elimínalos; no son rutas ni componentes válidos allí.
4. Asegura que app/components/HomeCTA.tsx exista.
5. Reemplaza los archivos del proyecto por los de este paquete manteniendo las mismas rutas. No borres app/servicios ni app/contacto.
6. Haz estos cambios únicamente en la rama rediseno-PRAK del fork; no en main ni en producción.

La corrección del error de TypeScript consiste en que app/page.tsx importa @/app/components/HomeCTA y ese componente ahora está incluido en app/components/HomeCTA.tsx.
