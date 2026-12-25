async function cargarDatosPublicados(){
 const coleccionesPublicadas=await Promise.all(colecciones.map(async k=>{
  const respuesta=await fetch('datos/'+k+'.json',{cache:'no-cache'});
  if(!respuesta.ok)throw Error('No se pudo cargar '+k+' ('+respuesta.status+').');
  const fichas=await respuesta.json();
  if(!Array.isArray(fichas))throw Error('Formato de fichas no válido.');
  const usados=new Set();
  return fichas.filter(f=>f&&typeof f.titulo==='string'&&f.titulo.trim()).map(f=>{
   const ficha={}; for(const campo of campos)ficha[campo]=typeof f[campo]==='string'?f[campo]:'';
   const baseId=ficha.id||normalizar(ficha.titulo).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'ficha';
   let id=baseId,n=2;while(usados.has(id))id=baseId+'-'+n++;
   usados.add(id);ficha.id=id;return ficha;
  });
 }));
 return validarDatos(Object.fromEntries(colecciones.map((k,i)=>[k,coleccionesPublicadas[i]])));
}
async function iniciar(){
const data=await cargarDatosPublicados();
const $=s=>document.querySelector(s);
let categoria='Todos', consulta='';
const filters=$('#filters'), grid=$('#destinations'), dialog=$('#detail');
function destinoCard(item){
return '<article class="destination"><div class="cover">'+fotoHTML(item)+'<span class="category">'+escapar(item.categoria)+'</span></div><div class="card-content"><p class="location">'+escapar(item.ubicacion)+'</p><h3>'+escapar(item.titulo)+'</h3><p>'+escapar(item.resumen)+'</p><div class="card-actions"><button class="text-button" data-detail="destinos" data-id="'+escapar(item.id)+'">Conocer lugar</button>'+(item.mapa?enlace(mapaUrl(item.mapa),'Ver mapa','map-link'):'')+'</div></div></article>';
}
function renderDestinos(){
const cats=['Todos',...new Set(data.destinos.map(d=>d.categoria).filter(Boolean))];
if(!cats.includes(categoria))categoria='Todos';
filters.innerHTML=cats.map(c=>'<button class="filter '+(c===categoria?'active':'')+'" data-category="'+escapar(c)+'" aria-pressed="'+(c===categoria)+'">'+escapar(c)+'</button>').join('');
const list=data.destinos.filter(i=>(categoria==='Todos'||i.categoria===categoria)&&normalizar([i.titulo,i.categoria,i.ubicacion,i.resumen,i.texto].join(' ')).includes(normalizar(consulta.trim())));
grid.innerHTML=list.map(destinoCard).join('');
$('#resultCount').textContent=list.length+' '+(list.length===1?'lugar':'lugares')+(consulta.trim()?' para “'+consulta.trim()+'”':' para descubrir');
$('#empty').hidden=list.length!==0;
}
function renderHistorias(){ $('#stories').innerHTML=data.historias.map(i=>'<article class="story">'+fotoHTML(i)+'<div class="story-copy"><p class="location">'+escapar(i.categoria)+'</p><h3>'+escapar(i.titulo)+'</h3><p>'+escapar(i.resumen)+'</p><button class="text-button" data-detail="historias" data-id="'+escapar(i.id)+'">Leer historia</button></div></article>').join('')||'<p>Pronto habrá nuevas historias.</p>';}
function renderFood(){ $('#food').innerHTML=data.gastronomia.map(i=>'<article class="food-item"><div><h3>'+escapar(i.titulo)+'</h3><p>'+escapar(i.resumen)+'</p></div><button class="text-button" data-detail="gastronomia" data-id="'+escapar(i.id)+'">Leer más</button></article>').join('')||'<p>Pronto habrá nuevas historias gastronómicas.</p>';}
function renderCreditos(){const items=colecciones.flatMap(k=>data[k]);const sources=[...new Map(items.filter(i=>urlValida(i.fuente)).map(i=>[i.fuente,i])).values()];const photos=[...new Map(items.filter(i=>urlValida(i.fotoFuente)).map(i=>[i.fotoFuente,i])).values()];$('#credits').innerHTML='<li><strong>Documentación:</strong></li>'+sources.map(i=>'<li>'+enlace(i.fuente,i.fuenteNombre||i.titulo)+'</li>').join('')+'<li><strong>Fotografía:</strong></li><li><a href="https://commons.wikimedia.org/wiki/File:Malec%C3%B3n_Roca_-_Huacho.jpg" target="_blank" rel="noopener noreferrer">Malecón Roca – Ando21, CC BY-SA 4.0</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">Licencia</a></li>'+photos.map(i=>'<li>'+enlace(i.fotoFuente,i.credito||i.titulo)+(i.licencia?' · '+enlace(i.licencia,'Licencia'):'')+'</li>').join('');}
function abrirFicha(tipo,id){const i=data[tipo]?.find(x=>x.id===id);if(!i)return;$('#detailContent').innerHTML=(i.imagen?fotoHTML(i,'detail-photo'):'')+'<div class="detail-body"><p class="location">'+escapar(i.categoria)+' · '+escapar(i.ubicacion)+'</p><h2>'+escapar(i.titulo)+'</h2>'+parrafos(i.texto||i.resumen)+(i.consejo?'<div class="tip"><strong>Antes de visitar</strong><br>'+escapar(i.consejo)+'</div>':'')+'<div class="detail-links">'+(i.mapa?enlace(mapaUrl(i.mapa),'Abrir ubicación en Google Maps'):'')+enlace(i.fuente,'Consultar fuente')+'</div><div class="detail-credits">'+(i.credito?'Fotografía: '+escapar(i.credito)+' · '+enlace(i.fotoFuente,'Archivo original')+' '+enlace(i.licencia,'Licencia')+'<br>':'')+(i.fuenteNombre?'Fuente: '+escapar(i.fuenteNombre):'')+'</div></div>';dialog.showModal();}
document.addEventListener('click',e=>{const d=e.target.closest('[data-detail]');if(d)abrirFicha(d.dataset.detail,d.dataset.id);const c=e.target.closest('[data-category]');if(c){categoria=c.dataset.category;renderDestinos();}});
$('#closeDetail').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();}});
$('#destinationSearch').addEventListener('input',e=>{consulta=e.target.value;renderDestinos();});
$('#heroSearch').addEventListener('submit',e=>{e.preventDefault();consulta=$('#heroQuery').value;categoria='Todos';$('#destinationSearch').value=consulta;renderDestinos();$('#destinos').scrollIntoView({behavior:'smooth'});});
$('#clearSearch').addEventListener('click',()=>{categoria='Todos';consulta='';$('#destinationSearch').value='';$('#heroQuery').value='';renderDestinos();});
$('#menuToggle').addEventListener('click',()=>{const open=$('#navigation').classList.toggle('open');$('#menuToggle').setAttribute('aria-expanded',open);});
$('#navigation').addEventListener('click',()=>{$('#navigation').classList.remove('open');$('#menuToggle').setAttribute('aria-expanded','false');});
renderDestinos();renderHistorias();renderFood();renderCreditos();

}
iniciar().catch(error=>{
 console.error('Error al cargar los contenidos:',error);
 document.querySelector('#resultCount').textContent='No se pudieron cargar los destinos. Actualiza la página o vuelve a intentarlo más tarde.';
 document.querySelector('#stories').textContent='No se pudieron cargar las historias.';
 document.querySelector('#food').textContent='No se pudieron cargar las fichas gastronómicas.';
});
