# Tabla_Bitacora

Estado: levantamiento, propuesta no definitiva. Fuente: descripción del propietario y referencia visual del formulario anterior. No reproducir su estética.

## Modelo lógico

| Campo original | Tipo propuesto | Observación |
|---|---|---|
| ID_REGISTRO | UUID v4 | Clave primaria, aleatoria y única; validar unicidad en persistencia |
| ID_USUARIO | texto | Referencia a usuarios; conservar ceros iniciales si existen |
| CLIENTE | referencia | Catálogo clientes; clave física pendiente |
| FECHA | fecha | ISO YYYY-MM-DD, presentación DD/MM/YYYY |
| APLICATIVO | referencia | Catálogo aplicativos; admite ausencia según reglas pendientes |
| CASO | texto | Número de caso; no asumir unicidad ni prefijo obligatorio |
| FACTURABLE | booleano | Presentación Sí/No; migración de SI/NO |
| TIPO | referencia | Tipo de solicitud; catálogo y obligatoriedad pendientes |
| ETAPA | referencia | Etapa; catálogo y obligatoriedad pendientes |
| ACTIVIDAD | texto largo | Multilínea |
| HORAS | decimal | Duración; precisión y mínimos pendientes |
| ELIMINADO | booleano legado | Propuesta de retirar, pendiente política de borrado/auditoría |
| NOMBRE | texto legado | Propuesta de derivar desde usuarios; verificar necesidad histórica |

## Comportamiento observado
- Usuario, cliente, caso, aplicativo, tipo de solicitud, etapa, actividad, horas y facturable.
- Fecha única o rango de fechas. La tabla contiene una sola fecha por fila; propuesta de generar una fila por día, pendiente confirmar inclusión de festivos/fines de semana y distribución de horas.
- Formulario antiguo indica horas facturables según Tabla_ReglasHoras; fallback 9 h L-J / 6 h V desde 17/07/2026; máximo total diario 15 h. Son reglas observadas, no ratificadas para el nuevo sistema. Confirmar vigencia, límites, excepciones y tratamiento de registros anteriores.
- CRUD previsto: alta, consulta, edición y eliminación según permisos y política pendiente.
- Los ejemplos originales muestran actividades sin aplicativo/tipo y casos con prefijo; no inferir obligatoriedad ni formato universal.

## Ejemplos sintéticos (no datos reales)
| Usuario | Cliente | Fecha | Aplicativo | Caso | Facturable | Tipo | Etapa | Actividad | Horas |
|---|---|---|---|---|---|---|---|---|---|
| DEMO-001 | Cliente demo A | 2025-01-02 | — | DEMO-0 | No | — | Vacaciones | Vacaciones | 9 |
| DEMO-002 | Cliente demo B | 2025-01-02 | Servicio demo | DEMO-865 | Sí | Acompañamiento | Desarrollo | Pruebas de funcionalidad de ejemplo | 9 |

## Pendientes
Catálogos, usuarios, roles, almacenamiento autorizado, concurrencia, reglas de horas, alcance del rango, edición/borrado, histórico y migración de identificadores legados. No guardar datos reales ni captura en Git. No implementar todavía.
