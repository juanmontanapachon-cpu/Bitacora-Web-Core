# Prueba local de Bitácora Core

Estado: candidata de demostración, no producción. Usar exclusivamente datos ficticios.

1. Descargar el ZIP de la rama qa/core-stabilization desde GitHub o clonar la rama.
2. Extraer completamente a una carpeta local. Mantener index.html, css/ y js/ juntos; no abrir desde el visor del ZIP.
3. Abrir index.html con Edge o Chrome moderno. No instalar Node, Office ni servidor. Los perfiles son simulados, no autenticados.
4. Crear actividad demo; consultar, editar, recargar y eliminar. Verificar dashboard y calendario. Cambiar entre USER, ADMIN y SUPERADMIN. Importar un XLSX sintético de Jira con aplicación previamente configurada. Exportar XLSX y abrir en Excel para comprobar hojas y datos.
5. Registrar navegador, versión, sistema operativo, pasos, resultado esperado y observado. No incluir datos personales ni corporativos reales en evidencias.

## Límites conocidos
- localStorage depende de navegador, perfil y ubicación del archivo; no comparte datos ni garantiza capacidad para 100.000 registros. Mover el HTML puede cambiar el almacenamiento accesible. No limpiar datos del navegador si se desean conservar pruebas.
- Resumen exportado es una agregación estática, no una tabla dinámica nativa. Plantilla real de estimaciones pendiente.
- QA en Chromium no garantiza funcionamiento en Edge corporativo con políticas restrictivas. No se ha certificado autenticación o seguridad.
- Producción requiere almacenamiento compartido y autorización efectiva, según docs/persistencia.md.

## Gate de liberación
Aprobar QA de núcleo, E2E, revisión visual y prueba Excel local. Diferenciar aprobación de demo de aprobación de producción. No desplegar datos reales hasta cumplir requisitos corporativos.
