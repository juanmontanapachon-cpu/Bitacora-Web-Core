# Tabla_ReglasHoras

Estado: levantamiento. Finalidad confirmada: configurar las horas mínimas diarias que cada usuario debe registrar en Bitácora para aparecer al día.

| Campo | Tipo lógico propuesto | Regla |
|---|---|---|
| FECHA_INICIO | fecha | PK propuesta, inicio de vigencia, única; ISO YYYY-MM-DD |
| LUNES | decimal | Horas mínimas |
| MARTES | decimal | Horas mínimas |
| MIERCOLES | decimal | Horas mínimas; mapear encabezado MIÉRCOLES |
| JUEVES | decimal | Horas mínimas |
| VIERNES | decimal | Horas mínimas |
| ACTIVO | booleano | Solo una regla activa según propietario; significado histórico pendiente |

## Datos proporcionados
- 2020-01-01: 9,9,9,9,8; ACTIVO=SI; 44 horas semanales.
- 2026-07-17: 9,9,9,9,6; ACTIVO=SI; 42 horas semanales.
Existe una contradicción entre ambos registros activos y la regla explícita de máximo uno activo. No modificar datos originales. Propuesta: ACTIVO identifica la regla actualmente vigente, las demás permanecen como históricas y siguen siendo elegibles para cálculos según su período de vigencia. Confirmar distinción entre regla histórica válida y anulada, reglas futuras y si se necesita estado adicional o ACTIVO derivado.

## Resolución temporal propuesta
Para fecha D seleccionar la regla válida con mayor FECHA_INICIO <= D, incluyendo históricas válidas; nunca aplicar únicamente ACTIVO al histórico. Cada regla rige hasta el día anterior a la siguiente regla válida. Si no existe regla aplicable, informar configuración faltante; no asumir cero ni aplicar retroactivamente reglas posteriores. No alterar historia automáticamente con cambios retroactivos. Activación/desactivación debe ser consistente y atómica según almacenamiento disponible; no activar anticipadamente reglas futuras. Evitar dos reglas para la misma fecha.

## Cumplimiento propuesto
Comparar suma de horas elegibles por usuario y fecha con mínimo aplicable; al día cuando alcanza o supera mínimo. No compensar déficits de un día con excedentes de otro salvo regla explícita. Pendiente definir si cuentan horas totales o únicamente facturables: formulario antiguo menciona facturables pero propietario aquí habla de horas registradas. Mantener límite máximo total diario (15 h observado en formulario anterior) separado del mínimo; confirmar vigencia. No asumir reglas para sábados y domingos, festivos, Leaves parciales/totales, exonerados, usuarios inactivos o fechas futuras; integrar según reglas ratificadas. Exonerado no equivale a impedir registro.

## CRUD propuesto
Consultar historial, crear nueva vigencia, editar con advertencia de impacto histórico, retirar/anular según política aprobada. Preferir nueva vigencia a sobrescribir una regla usada. Validar números finitos no negativos, precisión y límites según política; no imponer máximo de 15 sin confirmar. Mostrar fecha efectiva, resumen semanal y estado. Permisos administrativos pendientes.

## Pruebas de aceptación propuestas
- 2026-07-10 viernes: mínimo 8; 2026-07-17 viernes: mínimo 6.
- 2026-07-16 jueves: mínimo 9 bajo regla histórica; 2026-07-20 lunes: mínimo nominal 9 antes de evaluar festivos.
- 2026-07-17 con 6 horas elegibles: al día; con 5: pendiente por 1.
- Rechazar fecha de inicio duplicada y más de una regla actualmente activa.
- Una regla futura no altera mínimos actuales; ausencia de regla se reporta explícitamente.

Dependencias: Tabla_Bitacora, Tabla_Usuarios (Exonerado/Estado), Tabla_Festivos, Leaves y analítica. Modelo lógico provisional; no implementación ni cambios en datos reales.
