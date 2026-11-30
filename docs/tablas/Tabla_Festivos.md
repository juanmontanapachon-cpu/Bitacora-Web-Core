# Tabla_Festivos

Estado: levantamiento. Fuente: descripción del propietario. Tabla central para identificar festivos en Bitácora, Leaves y todos los calendarios.

| Campo | Tipo lógico propuesto | Regla |
|---|---|---|
| Fecha | fecha | PK propuesta si existe un único calendario; ISO YYYY-MM-DD, visualización DD/MM/YYYY; evitar duplicados |
| Nombre | texto | Nombre no vacío del festivo |

Ejemplos suministrados: 2025-01-06 — Día de los Reyes Magos; 2025-03-24 — Día de San José. Son ejemplos del propietario, no un catálogo anual verificado.

## CRUD propuesto
- Consultar por año, mes, fecha o nombre.
- Crear, editar y eliminar con permisos administrativos por confirmar; validar fecha, nombre y unicidad.
- Advertir sobre impactos en registros, Leaves y cálculos históricos antes de modificar o eliminar fechas ya utilizadas. No recalcular ni alterar automáticamente registros históricos sin política aprobada.
- Propuesta opcional: importación anual masiva con vista previa y deduplicación; fuente y política pendientes. No depender de servicios externos para consultas ordinarias.

## Servicio transversal de calendario
Funciones conceptuales: esFestivo(fecha), obtenerFestivo(fecha), esFinDeSemana(fecha), esDiaLaboral(fecha, contexto), obtenerFestivos(rango), contarDiasLaborales(rango, contexto). Tratar fechas como días civiles sin desplazamientos de zona horaria. Centralizar invalidación de caché/actualización de consultas si corresponde.

Consumidores: Tabla_Bitacora (rangos y cumplimiento de horas), Leaves (cómputo según tipo de ausencia), calendarios (marcado visual y nombre), analítica (días esperados y cumplimiento). No asumir que registrar trabajo en festivos está prohibido ni que todos los tipos de ausencia excluyen festivos. Definir reglas por módulo, jornada y excepciones.

## Pendientes
Confirmar calendario único colombiano o calendarios por país/cuenta; si hay múltiples calendarios o varios festivos por fecha, revisar clave primaria. Confirmar permisos CRUD, tratamiento de cambios históricos, fuente de actualización anual, jornadas y fines de semana aplicables, integración con Tabla_ReglasHoras y Leaves. No implementar aún ni cargar calendario completo sin confirmación.
