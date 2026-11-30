const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
const ctx=vm.createContext({crypto:require("node:crypto").webcrypto});for(const f of ["core.js","migration.js"])vm.runInContext(fs.readFileSync(path.join(__dirname,"../js",f),"utf8"),ctx);const C=ctx.Core,M=ctx.Migration;
const users=["ID_Usuario","Nombre","Fecha nacimiento","Correo Electronico","Estado","ROL","Exonerado","Sesion","Cuenta","Acceso Bitacora","Acceso TD","Admin TD","CanHOTO","Cuentas Admin"];
const user=(id,email,session="USER")=>[id,"Persona "+id,"",email,"ACTIVO","Analista","NO",session,"Cliente QA","SI","NO","NO","NO",""];
const sheets=()=>[
{name:"Tabla_Clientes",rows:[["CLIENTE","USA_APLICATIVOS","USA_TIPO_SOLICITUD","USA_ETAPAS","TABLA_APLICATIVOS","TABLA_TIPO_SOLICITUD","TABLA_ETAPAS","CASO_PREFIJO"],["Cliente QA","SI","NO","NO","Tabla_Aplicativos","","","QA"]]},
{name:"Tabla_Aplicativos",rows:[["Aplicativo"],["App QA"]]},
{name:"Tabla_Usuarios",rows:[users,user("S","s@example.invalid","SUPERADMIN"),user("U","u@example.invalid"),user("U","other@example.invalid"),user("V","v@example.invalid"),user("W","v@example.invalid"),user("X","")]},
{name:"Tabla_Bitacora",rows:[["ID_REGISTRO","ID_USUARIO","CLIENTE","FECHA","APLICATIVO","CASO","FACTURABLE","TIPO","ETAPA","ACTIVIDAD","HORAS","ELIMINADO","NOMBRE"],["R1","U","Cliente QA","2026-01-01","App antigua","QA-1","SI","-","-","Actividad",5,"","Persona"],["R2","U","Cliente QA","2026-01-02","App QA","QA-1","","-","-","Actividad",2,"SI","Persona"]]},
{name:"Tabla_Estimaciones",rows:[["ID","Caso","Rol","Hora Base","Hora Total","Tiempos y materiales","Aplicacion"],["E","QA-1","Analista","1","-2","",""]]},
{name:"Tabla_Jira_Casos",rows:[["Fecha de carga","Tipo de Incidencia","Clave de incidencia","Aplicación","Tiempos y materiales"],["46266.5","Solicitud","QA-1","App antigua","NO"]]},
{name:"Tabla_Festivos",rows:[["Fecha","Nombre"]]},
{name:"Tabla_Eventos",rows:[["Fecha","Descripcion"],["2026-01-01","Evento"]]},
{name:"Tabla_ReglasHoras",rows:[["FECHA_INICIO","LUNES","MARTES","MIÉRCOLES","JUEVES","VIERNES","ACTIVO"],["2020-01-01",9,9,9,9,8,"SI"]]}
];
test("maestro concilia filas, elimina demo y preserva conflictos",()=>{const p=M.plan(C.seed(),sheets(),{master:true});assert.equal(p.errors.length,0);assert.equal(p.totals.sourceRows,p.totals.accountedRows);assert.equal(p.db.users.length,5);assert.ok(!p.db.users.some(u=>u.id.startsWith("DEMO")));assert.equal(p.db.users.find(u=>u.id==="U").legacyConflictRows.length,2);assert.equal(p.db.users.find(u=>u.id==="U").active,false);assert.equal(p.db.users.filter(u=>u.identityBlocked).length,4);assert.equal(p.db.records.length,2);assert.equal(p.totals.hours,5);assert.equal(p.totals.grossHours,7);assert.equal(p.db.estimates[0].total,-2);assert.equal(p.db.estimates[0].tm,null);assert.equal(p.db.records[1].billable,null);assert.equal(p.db.apps.find(x=>x.name==="App antigua").active,false);assert.equal(p.db.records[0].app,p.db.jira[0].app);assert.equal(p.db.jira[0].loaded.slice(11,16),"12:00");assert.equal(p.db.events[0].name,"Evento")});
test("maestro incompleto no se aprueba",()=>{const p=M.plan(C.seed(),sheets().filter(s=>s.name!=="Tabla_Jira_Casos"),{master:true});assert.ok(p.errors.some(e=>e.message.includes("Hoja obligatoria")))});
test("importación ordinaria mantiene rechazo de duplicados",()=>{const p=M.plan(C.seed(),sheets().filter(s=>s.name==="Tabla_Usuarios"));assert.ok(p.errors.length)});
