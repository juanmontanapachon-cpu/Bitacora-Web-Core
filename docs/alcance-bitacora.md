# Entrega Bitácora Core

TD y HOTO excluidos. Registro individual/rango, CRUD, dashboard personal, pendientes, análisis consolidado por usuario/caso/app, catálogos, calendario, estimaciones, Jira y exportaciones. ADMIN limitado a cuentas autorizadas; SUPERADMIN global propuesto. Autenticación y almacenamiento compartidos pendientes de infraestructura corporativa autorizada. Prototipo local no constituye seguridad ni sincronización.

## Jira
Encabezados: Fecha de carga; Tipo de Incidencia; Clave de incidencia; Aplicación; Tiempos y materiales. Fecha puede ser serial Excel fraccional. Clave de incidencia candidata a clave dentro del contexto cliente; seleccionar contexto al importar. Upsert propuesto, no eliminar ausentes, validar duplicados, aplicaciones desconocidas y valores SI/NO. Sugerir casos por clave y aplicativo; no sobrescribir actividad histórica. No guardar datos reales en Git.

## Exportación
Libro de referencia: Resumen dinamico (765 filas, 5 columnas), Detalle Bitacora (10453 filas incluyendo encabezado, 14 columnas). Detalle: ID REGISTRO, ID USUARIO, NOMBRE, FECHA, ANIO (Fecha), MES (Fecha), CLIENTE, APLICATIVO, CASO, TIPO, ETAPA, FACTURABLE, ACTIVIDAD, HORAS. Resumen facturable por APLICATIVO, CASO, TIPO, NOMBRE, Suma de HORAS. Reproducir filtro de mes/año y resumen; tabla dinámica nativa pendiente de soporte. No copiar datos originales.

## Decisiones provisionales
Cumplimiento diario por horas totales, excluye festivos y fines de semana, exonerados e inactivos, hasta fecha actual. Leaves aún no implementado. Rango: mismas horas por día hábil. Máximo diario 15h provisional observado. Estimaciones: formato fuente aún pendiente. Validar estas decisiones antes de producción.
