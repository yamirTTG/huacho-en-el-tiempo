const $=s=>document.querySelector(s);
let data=leerDatos(),tipo='destinos',editing=null,photoData='';
const form=$('#entryForm');
const fields=campos.filter(x=>x!=='id');
function setStatus(text,error=false){$('#status').textContent=text;$('#status').classList.toggle('error',error);}
function current(){return data[tipo];}
function showList(){
let q=normalizar($('#adminSearch').value);
const list=current().filter(i=>normalizar(i.titulo+' '+i.categoria+' '+i.ubicacion).includes(q));
$('#entryList').innerHTML=list.map(i=>'<button class="entry '+(i.id===editing?'active':'')+'" data-id="'+escapar(i.id)+'">'+(imagenValida(i.imagen)?fotoHTML(i,'entry-thumb'):'<span class="entry-thumb">✦</span>')+'<span><strong>'+escapar(i.titulo)+'</strong><small>'+escapar(i.categoria)+' · '+escapar(i.ubicacion)+'</small></span></button>').join('')||'<p class="entry-empty">No hay fichas en esta sección.</p>';
}
function updatePreview(){const src=imagenValida(photoData||form.elements.imagen.value.trim());$('#imagePreview').innerHTML=src?'<img src="'+escapar(src)+'" alt="Vista previa">':'Sin fotografía';}
function edit(id,scroll=false){
editing=id||null;const item=current().find(i=>i.id===id)||{};
form.reset();photoData=item.imagen?.startsWith('data:image/')?item.imagen:'';
for(const f of fields)form.elements[f].value=f==='imagen'&&photoData?'':(item[f]||'');
$('#formTitle').textContent=editing?'Editar ficha':'Nueva ficha';
$('#deleteEntry').hidden=!editing;
document.querySelectorAll('.destination-only').forEach(e=>e.hidden=tipo!=='destinos');updatePreview();showList();
if(scroll)$('#editPanel').scrollIntoView({behavior:'smooth',block:'start'});
}
function persist(next,message){try{guardarDatos(next);data=next;setStatus(message);return true;}catch(e){setStatus('No se pudo guardar. Puede haberse llenado el almacenamiento local. Usa imágenes más pequeñas y guarda un respaldo.',true);return false;}}
function download(filename,content,mime){const blob=new Blob([content],{type:mime});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
$('#collection').addEventListener('change',e=>{tipo=e.target.value;$('#adminSearch').value='';edit(null);});
$('#adminSearch').addEventListener('input',showList);
$('#entryList').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)edit(b.dataset.id,true);});
$('#newEntry').addEventListener('click',()=>{edit(null,true);form.elements.titulo.focus();});
$('#cancel').addEventListener('click',()=>edit(null));
form.elements.imagen.addEventListener('input',()=>{photoData='';$('#photoUpload').value='';updatePreview();});
$('#removeImage').addEventListener('click',()=>{photoData='';form.elements.imagen.value='';$('#photoUpload').value='';updatePreview();});
$('#photoUpload').addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>1500000){setStatus('Selecciona una imagen JPG, PNG o WebP menor de 1,5 MB.',true);e.target.value='';return;}const r=new FileReader();r.onload=()=>{photoData=String(r.result);form.elements.imagen.value='';updatePreview();setStatus('Imagen preparada. Guarda la ficha para conservarla.');};r.onerror=()=>setStatus('No se pudo leer la imagen.',true);r.readAsDataURL(file);});
form.addEventListener('submit',e=>{e.preventDefault();const item={id:editing||('ficha-'+Date.now()+'-'+Math.random().toString(36).slice(2,8))};for(const f of fields)item[f]=form.elements[f].value.trim();item.imagen=photoData||item.imagen;if(!item.titulo||!item.categoria||!item.ubicacion||!item.resumen||!item.texto){setStatus('Completa los campos obligatorios.',true);return;}if(item.imagen&&!imagenValida(item.imagen)){setStatus('La ruta de imagen debe comenzar con assets/ o ser una URL HTTP(S).',true);return;}for(const f of ['fotoFuente','licencia','fuente'])if(item[f]&&!urlValida(item[f])){setStatus('Los enlaces de fuentes y licencias deben ser URL HTTP o HTTPS válidas.',true);return;}const next=JSON.parse(JSON.stringify(data));const idx=next[tipo].findIndex(i=>i.id===item.id);if(idx>=0)next[tipo][idx]=item;else next[tipo].push(item);if(persist(next,'Ficha guardada en este navegador. Exporta para publicar los cambios.'))edit(item.id);});
$('#deleteEntry').addEventListener('click',()=>{if(!editing||!confirm('¿Eliminar esta ficha del borrador local?'))return;const next=JSON.parse(JSON.stringify(data));next[tipo]=next[tipo].filter(i=>i.id!==editing);if(persist(next,'Ficha eliminada del borrador local.'))edit(null);});
$('#backup').addEventListener('click',()=>{download('huacho-respaldo.json',JSON.stringify(data,null,2),'application/json');setStatus('Respaldo preparado para descargar.');});
$('#exportJs').addEventListener('click',()=>{download('contenidos.js','// Contenidos exportados desde el editor local.\nwindow.CONTENIDOS = '+JSON.stringify(data,null,2)+';\n','text/javascript');setStatus('Contenido preparado para descargar. Reemplaza el archivo original y vuelve a publicar.');});
$('#importFile').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{const next=validarDatos(JSON.parse(await f.text()));if(confirm('¿Reemplazar el borrador actual por los contenidos de este respaldo?')){if(persist(next,'Respaldo importado.'))edit(null);}}catch(err){setStatus('No se pudo importar: '+err.message,true);}finally{e.target.value='';}});
$('#reset').addEventListener('click',()=>{if(!confirm('¿Eliminar los cambios locales y volver a la versión publicada? Descarga primero un respaldo si quieres conservarlos.'))return;try{localStorage.removeItem(STORE_KEY);data=validarDatos(window.CONTENIDOS);edit(null);setStatus('Versión publicada restaurada.');}catch{setStatus('No se pudo restaurar el contenido.',true);}});
edit(null);showList();
