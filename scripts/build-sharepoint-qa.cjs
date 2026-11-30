"use strict";
const fs=require("node:fs"),path=require("node:path");
function build(files){
 const get=p=>{if(typeof files[p]!=="string")throw Error("Missing "+p);return files[p]};
 const replace=(s,from,to)=>{if(!s.includes(from))throw Error("Build contract missing: "+from.slice(0,80));return s.replace(from,()=>to)};
 let html=get("index.html"),css=get("css/app.css"),core=get("js/core.js"),app=get("js/app.js");
 core=replace(core,'const key="bitacora-core-v1";','const key="bitacora-core-v1";let volatile=null;const localStorage={getItem:()=>volatile,setItem:(_key,value)=>{volatile=value}};');
 app=replace(app,'function persist(){','function persist(){');
 app=replace(app,'"Configuración","Importaciones"]','"Configuración"]');
 app=replace(app,'const x=e.target;if(x.id==="restoreFile"','const x=e.target;if(x.type==="file"){x.value="";return}if(x.id==="restoreFile"');
 app=replace(app,'const a=b.dataset.action,id=b.dataset.id;','const a=b.dataset.action,id=b.dataset.id;if(["export","backupLocal","migrationReport","migrationExport","applyMigration"].includes(a)){status("Operación deshabilitada en demostración temporal");return}');
 app=replace(app,'function download(content,file,type){','function download(content,file,type){throw Error("Descargas deshabilitadas en demostración temporal");');
 html=replace(html,'<title>Bitácora Core</title>','<title>Bitácora SharePoint · QA</title>');
 html=replace(html,'Entorno local de pruebas','QA temporal · sin almacenamiento');
 html=replace(html,'Modo local de demostración: los datos permanecen en este navegador. No es autenticación ni almacenamiento corporativo compartido.','QA EXCLUSIVAMENTE CON DATOS FICTICIOS. Los cambios de esta interfaz se pierden al recargar. Para guardar información, utiliza el formulario nativo de la lista de prueba en la página SharePoint. Esta interfaz no consulta ni guarda en SharePoint.');
 html=replace(html,'<link rel="stylesheet" href="css/app.css">','<style>'+css+'\n.notice{border:2px solid #b45309!important;background:#fff7ed!important;color:#78350f!important;font-weight:700}input[type=file],label:has(input[type=file]),[data-action=export],[data-action=backupLocal]{display:none!important}</style>');
 for(const p of ["js/core.js","js/xlsx.js","js/migration.js","js/app.js"])html=replace(html,`<script defer src="${p}"></script>`,"");
 app=replace(app,"$(\"editForm\").addEventListener(\"submit\",e=>{e.preventDefault();const backup=JSON.stringify(db);","$(\"qaSimulateSave\").addEventListener(\"click\",e=>{e.preventDefault();const backup=JSON.stringify(db);");
 app=replace(app,"status(\"Cambios guardados\")","status(\"Cambios temporales en memoria; no guardados en SharePoint\")");
 html=replace(html,"<button class=\"primary\" type=\"submit\">Guardar</button>","<button class=\"primary\" type=\"button\" id=\"qaSimulateSave\">Simular guardado</button>");
 const scripts=[core,get("js/xlsx.js"),get("js/migration.js"),app];for(const x of scripts)if(/<\/script/i.test(x))throw Error("Unsafe script terminator");
 html=replace(html,"</body>",scripts.map(s=>"<script>\n"+s+"\n</script>").join("\n")+"</body>");
 return html;
}
const root=path.resolve(__dirname,"..");const paths=["index.html","css/app.css","js/core.js","js/xlsx.js","js/migration.js","js/app.js"];const files=Object.fromEntries(paths.map(p=>[p,fs.readFileSync(path.join(root,p),"utf8")]));const output=build(files);const dest=path.join(root,"sharepoint","Bitacora_QA.html");if(process.argv.includes("--check")){if(fs.readFileSync(dest,"utf8")!==output)throw Error("Bundle desactualizado");console.log("BUNDLE_CHECK_PASS")}else{fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,output)}
