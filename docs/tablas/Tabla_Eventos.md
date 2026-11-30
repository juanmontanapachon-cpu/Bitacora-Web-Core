# Tabla_Eventos

Estado: levantamiento. Fuente: descripción del propietario. Finalidad confirmada: registrar actividades organizadas por la compañía o el equipo que deban tenerse en cuenta, distintas de los festivos.

## Modelo lógico propuesto
| Campo | Tipo | Regla |
|---|---|---|
| ID_EVENTO | UUID v4 | PK propuesta, única; permite múltiples eventos en una fecha |
| FECHA | fecha | Fecha civil ISO YYYY-MM-DD, presentación DD/MM/YYYY |
| ACTIVIDAD | texto | Nombre o descripción no vacía del evento |

La tabla suministrada tiene dos encabezados Fecha; la descripción del segundo indica Actividad, pero los ejemplos contienen fechas repetidas en ambas columnas. Se propone renombrarlo ACTIVIDAD; confirmar si existen descripciones reales en el origen antes de migrar. No inventar descripciones de registros históricos.

## CRUD propuesto
Crear, consultar, editar y eliminar eventos según permisos por confirmar. Búsqueda por actividad, filtros por fecha, mes y año. Permitir varios eventos por fecha, advertir posibles duplicados exactos sin bloquear automáticamente eventos legítimos. Mostrar eventos y festivos diferenciados en el calendario, incluso cuando coinciden en fecha.

## Integración
Reutilizar el servicio transversal de calendario con obtenerEventos(fecha o rango). Los eventos no convierten automáticamente el día en festivo ni modifican horas esperadas, facturación, obligación de registro o cómputo de Leaves. Cualquier efecto operativo adicional requiere regla explícita aprobada.

## Ejemplos sintéticos
2026-12-15: Integración del equipo; 2026-12-15: Capacitación corporativa; 2026-12-18: Reunión de cierre anual. No representan eventos reales programados.

## Pendientes
Confirmar permisos de administración, alcance global o por cuenta/equipo, efectos especiales sobre jornada si existen, necesidad de eventos de varios días y significado de los valores repetidos de fecha en la segunda columna original. Mantener modelo mínimo hasta recibir requisitos adicionales. No implementar aún.
