# SharePoint híbrido — piloto QA

**No producción.** No cargar Excel maestro, usuarios reales, descripciones corporativas ni credenciales. La vista previa del HTML tiene origen aislado y almacenamiento bloqueado. El bundle usa memoria y no se conecta a SharePoint. Los registros nativos se guardan por separado; los cambios en el HTML desaparecen al recargar.

## Instalar demostración
1. Descargar solo sharepoint/Bitacora_QA.html desde el repositorio privado.
2. Cargar el archivo en la carpeta QA autorizada y cambiar el vínculo del componente Insertar de la página QA al nuevo HTML. Mantener permisos existentes.
3. Conservar el componente List conectado a BT_QA_Conexion. No requiere conexión dinámica con el HTML. No publicar cambios sin autorización del propietario.
4. Validar pantalla Inicio, cambio de perfil simulado, registro ficticio en memoria y reinicio al recargar. No confundir perfil simulado con identidad.

## Registro nativo — piloto
Usar la lista existente BT_QA_Conexion. No crear listas productivas todavía. Las dos filas de prueba existentes pueden quedar incompletas al agregar columnas requeridas; no modificarlas sin necesidad. Crear las columnas indicadas en activity-schema.json con los nombres exactos, luego abrir Nuevo y Editar formulario > Configurar diseño (si disponible). Aplicar activity-header.json en Encabezado y activity-body.json en Cuerpo. Si el nombre visible de Title difiere de Título, ajustar el JSON al nombre mostrado. JSON organiza el formulario; no ejecuta lógica personalizada ni impone permisos. Establecer límites de columna Horas entre 0.01 y 15; límite acumulado diario y catálogos dependientes no quedan resueltos. Habilitar versionado si autorizado. No cambiar permisos del sitio ni compartir con toda la organización.

## Gate de seguridad
Antes de datos reales, TI o propietario autorizado debe aprobar permisos de lista y comprobar dos cuentas independientes: A crea un registro ficticio, B no puede leer ni editar datos ajenos, ADMIN puede consultar según alcance autorizado. Probar tanto vista como acceso directo a elemento/lista/API. Filtro [Me] no es seguridad. Created By identifica autor nativo; para históricos se requiere propietario separado y autorización efectiva independiente de la vista. No almacenar datos reales hasta verificar estos controles. Un perfil simulado del HTML no otorga acceso. No usar el HTML como formulario productivo. No intentar cambiar CSP, sandbox, CORS, cookies o extraer credenciales.

## Referencias
- https://learn.microsoft.com/es-es/sharepoint/dev/declarative-customization/list-form-configuration
- https://support.microsoft.com/en-us/sharepoint/lists/data-and-lists/create-a-column-in-a-list-or-library

## Aceptación
- HTML: carga, navegación, perfil simulado, operación temporal y reinicio. Sin importación/exportación de archivos.
- Lista: creación de una actividad ficticia desde formulario nativo, persistencia tras recargar, autor y horas correctos.
- No hay sincronización automática ni buscador Jira conectado. La producción requiere aprobar modelo de seguridad y mecanismo de integración.
