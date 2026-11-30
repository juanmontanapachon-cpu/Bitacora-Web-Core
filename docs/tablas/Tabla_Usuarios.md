# Tabla_Usuarios

Estado: levantamiento; modelo propuesto pendiente de validación. La captura del CRUD anterior es referencia funcional, no visual. No almacenar datos personales reales ni capturas en Git.

| Campo original | Tipo lógico propuesto | Regla |
|---|---|---|
| ID_Usuario | texto | PK corporativa existente, única, conservar ceros iniciales; relacionar con ID_USUARIO de Tabla_Bitacora |
| Nombre | texto | Nombre del usuario |
| Fecha nacimiento | fecha | ISO YYYY-MM-DD; presentación DD/MM/YYYY; finalidad, obligatoriedad y acceso restringido pendientes |
| Correo Electronico | texto | Correo corporativo; validar formato; unicidad propuesta, confirmar excepciones |
| Estado | enumerado | ACTIVO/INACTIVO; propuesta: inactivo no inicia sesión ni opera, conserva histórico |
| ROL | referencia | Rol laboral, catálogo pendiente; distinto de Sesion |
| Exonerado | booleano | Exención de obligación de registrar actividades, no implica prohibición de registrarlas |
| Sesion | enumerado | USER/ADMIN/SUPERADMIN; autorización, no una sesión autenticada ni una credencial |
| Cuenta | referencia | Cuenta principal; catálogo pendiente |
| Acceso Bitacora | booleano | Acceso al módulo Bitácora |
| Acceso TD | booleano | Acceso a Talent Development |
| Admin TD | booleano | Funciones administrativas de TD; dependencia con Acceso TD pendiente de ratificación |
| CanHOTO | booleano | Acceso a diligenciamiento y procesos HOTO |
| Cuentas Admin | relación múltiple | Propuesta: tabla puente Tabla_Usuario_CuentaAdmin(ID_Usuario, ID_Cuenta), clave compuesta única; evitar CSV; catálogo y alcance pendientes |
| ModoListas | obsoleto | Retirar del nuevo modelo; ignorar durante migración |

Modelo propuesto: 13 campos principales más relación de cuentas administradas. Nombres físicos y almacenamiento pendientes. Las cuentas administradas limitan el ámbito de ADMIN; SUPERADMIN global es propuesta, confirmar si también se limita por cuentas. USER opera según permisos y ámbito por ratificar. No confundir rol laboral con perfil de aplicación. Permisos de módulos independientes; validar coherencia de Admin TD y Acceso TD. La autenticación y autorización efectiva deben verificarse en un servicio o almacenamiento confiable: ocultar controles en HTML no constituye seguridad.

## CRUD previsto
- Listar usuarios con búsqueda por nombre, ID o correo; filtros por estado, sesión, rol y cuenta; contadores.
- Crear y editar con validación de identificadores, referencias y permisos; impedir escalamiento no autorizado.
- Propuesta: desactivar en lugar de borrar usuarios referenciados; eliminación física solo según política aprobada y restricciones de integridad. Confirmar reactivación, edición del ID, facultades de cada perfil y auditoría.
- Selección múltiple de cuentas administradas; no escribir CSV en el nuevo modelo lógico.
- No replicar el diseño visual previo.

## Ejemplos sintéticos
Usuario DEMO-001, Persona Demo A, correo demo1@example.invalid, ACTIVO, rol Arquitecto, ADMIN, cuenta DEMO-A, exonerado Sí, permisos Bitácora/TD/Admin TD/HOTO Sí, administra DEMO-A.
Usuario DEMO-002, Persona Demo B, correo demo2@example.invalid, ACTIVO, rol Administrador, SUPERADMIN, cuenta DEMO-A, exonerado No, permisos Bitácora/TD/Admin TD/HOTO Sí, administra DEMO-A y DEMO-B. Fechas de nacimiento omitidas para evitar ejemplos innecesarios.

## Pendientes
Catálogos de cuentas y roles, autenticación corporativa, reglas de autorización por operación y cuenta, política de desactivación/eliminación, finalidad y privacidad de fecha de nacimiento, almacenamiento autorizado, migración y validación de permisos históricos. La relación de cuentas y la jerarquía descritas son propuestas, no decisiones ratificadas.
