# Tabla_Estimaciones

Estado: levantamiento. Archivo Excel de origen pendiente de entrega. No implementar importador ni asumir formato definitivo todavía.

| Campo original | Tipo lógico propuesto | Regla |
|---|---|---|
| ID | UUID v4 | PK propuesta; ID legado concatenaba Caso y Rol; conservar mapeo si existen referencias históricas |
| Caso | texto | Número del caso; formato y obligatoriedad por confirmar |
| Rol | referencia | Catálogo de roles; relación por confirmar |
| Hora Base | decimal | Valor independiente; precisión, rango y significado pendientes |
| Hora Total | decimal | Los ejemplos incluyen -3; no rechazar negativos ni asumir fórmula |
| Tiempos y materiales | booleano | SI/NO en origen; conversión explícita, no inferir vacíos |
| Aplicacion | referencia | Catálogo de aplicativos; confirmar clave y correspondencia |

Unicidad funcional candidata: Caso + Rol; confirmar si Aplicacion también forma parte de la clave y si hay otras dimensiones. UUID no sustituye restricción de unicidad funcional. No confundir ID técnico con ID legado.

## Funcionalidad confirmada
- Cargue masivo automático de casos, roles, horas base y demás campos desde Excel.
- CRUD independiente: crear, consultar, actualizar y eliminar según permisos; edición manual e importación operan sobre la misma fuente.
- Formato exacto del Excel y política de actualización pendientes de recibir el archivo.

## Flujo propuesto de importación
1. Seleccionar archivo local Excel sin subirlo a servicios externos no autorizados.
2. Interpretar hojas y encabezados según plantilla real; no ejecutar macros ni contenido activo.
3. Normalizar valores y validar tipos, referencias y duplicados; preservar valores negativos válidos.
4. Vista previa con filas nuevas, modificadas, sin cambios y rechazadas; mostrar errores por fila.
5. Confirmar cargue y persistir conforme a política ratificada; considerar atomicidad, concurrencia e idempotencia según almacenamiento disponible.
6. Mostrar resumen y errores; considerar trazabilidad de importaciones sin exponer datos sensibles.

Propuesta de motor reutilizable con mapeo por tabla. La lectura de XLSX desde HTML local puede requerir una biblioteca JS empaquetada localmente; no elegir dependencia ni CDN antes de verificar formato y restricciones corporativas. No prometer acceso directo de escritura a archivos compartidos desde HTML local.

## CRUD propuesto
Búsqueda por caso, filtros por rol/aplicación/T&M, edición de ambas horas, validación de clave funcional y borrado conforme a permisos. No se asume relación FK directa con Tabla_Bitacora.CASO; puede servir para consultas cruzadas si se confirma correspondencia.

## Ejemplo sintético
Caso DEMO-001, rol Arquitecto, Hora Base 0, Hora Total -3, Tiempos y materiales NO, Aplicacion APP-DEMO.

## Pendientes
Archivo Excel, hojas y encabezados, fórmulas vs valores, tipos y precisión, clave funcional, política de duplicados, reemplazo completo vs upsert, eliminación de filas ausentes, precedencia de cambios manuales frente a nuevos cargues, permisos, trazabilidad y persistencia. No copiar datos corporativos reales en Git.
