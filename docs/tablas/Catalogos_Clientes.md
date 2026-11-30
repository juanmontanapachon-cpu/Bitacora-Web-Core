# Catálogos conectados por cliente

Estado: levantamiento; propuesta lógica pendiente de ratificación. La captura anterior es referencia funcional exclusivamente.

## Seis tablas originales recibidas
- Tabla_Clientes: CLIENTE, USA_APLICATIVOS, USA_TIPO_SOLICITUD, USA_ETAPAS, TABLA_APLICATIVOS, TABLA_TIPO_SOLICITUD, TABLA_ETAPAS, CASO_PREFIJO.
- Tabla_Aplicativos: Aplicativo.
- Tabla_TipoSolicitud: Tipo de solicitud.
- Tabla_Credicorp: Credicorp (etapas).
- Tabla_TCS: TCS (etapas).
- Tabla_ITAU: ITAU (etapas).

Configuración de origen: TCS (NO,NO,SI; etapas Tabla_TCS), Credicorp (SI,SI,SI; aplicativos Tabla_Aplicativos, tipos Tabla_TipoSolicitud, etapas Tabla_Credicorp), ITAU (NO,NO,SI; etapas Tabla_ITAU). Los tres comparten prefijo GPTCS; no exigir unicidad del prefijo. Se pueden crear nuevos catálogos separados por cliente según necesidad. No almacenar filas corporativas reales en Git; esta descripción registra configuración funcional proporcionada, no un volcado de datos.

## Modelo propuesto: cuatro tablas
- Tabla_Clientes: ID_CLIENTE UUID PK, CLIENTE texto, USA_APLICATIVOS booleano, USA_TIPO_SOLICITUD booleano, USA_ETAPAS booleano, CASO_PREFIJO texto, ACTIVO booleano.
- Tabla_Aplicativos: ID_APLICATIVO UUID PK, ID_CLIENTE FK, APLICATIVO texto, ACTIVO booleano.
- Tabla_TipoSolicitud: ID_TIPO_SOLICITUD UUID PK, ID_CLIENTE FK, TIPO_SOLICITUD texto, ACTIVO booleano.
- Tabla_Etapas: ID_ETAPA UUID PK, ID_CLIENTE FK, ETAPA texto, ACTIVO booleano.

Retirar punteros a nombres de tablas físicas. Migrar etapas de cada tabla legado con el cliente correspondiente. Propuesta: unicidad de nombre normalizado dentro de cada cliente y catálogo; permitir mismo nombre en clientes distintos. Confirmar si algún catálogo debe compartirse entre clientes; si es necesario usar asociación explícita, no duplicar automáticamente. ACTIVO es campo nuevo propuesto para preservar referencias históricas. Desactivar cliente o catálogo no borra registros existentes. Confirmar si debe conservarse nombre histórico ante renombrados.

## Comportamiento de Bitácora
Al seleccionar cliente, consultar configuración y cargar únicamente opciones activas de ese cliente. Si indicador NO, ocultar/deshabilitar campo y almacenar ausencia (null propuesto), no texto de relleno. Si indicador SI, habilitar y cargar catálogo; obligatoriedad exacta pendiente. Al cambiar cliente, limpiar selecciones incompatibles y actualizar prefijo, sin afectar actividad/horas; validar nuevamente antes de persistir. Nunca aceptar una referencia de otro cliente. Si catálogo habilitado está vacío, informar configuración faltante; no inventar opciones. El prefijo debe venir del cliente; evitar duplicarlo si el usuario escribe caso completo. Confirmar formato, numeración, casos sin número y casos históricos; prefijo GPTCS compartido no identifica cliente de forma única. No inferir que '-' legado siempre equivale a null: confirmar si es una opción real o marcador de ausencia.

## CRUD administrativo conectado
Una sola sección de configuración con selector de cliente, alta/edición/desactivación de clientes y gestión de indicadores/prefijo; administración de aplicativos, tipos y etapas según cliente. Permitir habilitar nuevos catálogos y añadir elementos sin crear tablas físicas ni desplegar código. Búsqueda, filtros, validaciones de duplicados, integridad y permisos. Deshabilitar catálogo no elimina opciones previamente creadas ni modifica históricos. Confirmar alcance de ADMIN/SUPERADMIN y relación cuenta-cliente; no asumir que son equivalentes. Los controles visuales no sustituyen autorización efectiva.

## Dependencias y QA propuesto
Tabla_Bitacora: adaptar CLIENTE/APLICATIVO/TIPO/ETAPA a referencias coherentes; Tabla_Estimaciones: aplicación debe resolverse por cliente o contexto, no asumir que Caso identifica cliente; revisar migración de nombres históricos. Pruebas: cliente con solo etapas, cliente con tres catálogos, nuevo cliente sin cambios de código, cambio de cliente limpia referencias incompatibles, nombres iguales en clientes diferentes, prefijo compartido, catálogo vacío, desactivación conserva histórico, rechazo de referencias cruzadas. Ejemplos sintéticos de nombres: Cliente demo A, Aplicativo demo, Acompañamiento, Desarrollo.

Pendientes: almacenamiento físico, permisos, obligatoriedad, catálogos compartidos, semántica de '-' y prefijos, migración y tratamiento de renombrados. No implementar todavía.
