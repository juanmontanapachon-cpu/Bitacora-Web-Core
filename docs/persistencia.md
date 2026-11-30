# Persistencia y autenticación — decisión pendiente

El HTML abierto por file:// no puede garantizar autenticación corporativa, autorización efectiva, escritura concurrente en un Excel compartido ni acceso transparente a SharePoint. localStorage es demostración aislada; no es base compartida. No almacenar credenciales ni tokens en Git ni en archivos estáticos.

Opciones sin nuevas contrataciones (sujetas a aprobación y licencias existentes): SharePoint Lists con interfaz alojada en un contexto corporativo autorizado y autenticación Microsoft Entra; o servicio interno existente con API y control de acceso. No asumir permisos de registro de aplicación, CORS, acceso al tenant, licencias o posibilidad de alojar HTML. No utilizar GitHub como base operativa. Un archivo HTML distribuido por enlace no elimina estas restricciones.

Prueba de aceptación del entorno: dos usuarios autenticados en equipos distintos ven cambios autorizados; rechazo de escritura y lectura fuera de ámbito; concurrencia con control de versión; persistencia tras cerrar navegador; auditoría y recuperación; no exponer datos a perfiles sin permiso. Definir política de borrado, históricos y campos sensibles. Hasta lograrlo, usar solo datos sintéticos y mantener aviso de demostración.

Para elegir: confirmar si TI permite SharePoint Lists/Entra y un contexto web autorizado, o si existe API interna. No implementar autenticación simulada como seguridad real. El selector de perfiles actual es exclusivamente QA.
