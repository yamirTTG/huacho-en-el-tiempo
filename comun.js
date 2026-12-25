// Funciones compartidas por la guía y el editor. No usa servicios externos.
const STORE_KEY = 'huacho-contenidos-v1';
const colecciones = ['destinos','historias','gastronomia'];
const campos = ['id','titulo','categoria','ubicacion','resumen','texto','imagen','alt','credito','fotoFuente','licencia','fuenteNombre','fuente','mapa','consejo'];
function normalizar(t=''){return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}
function escapar(x=''){return String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function urlValida(x=''){try{const u=new URL(x);return ['https:','http:'].includes(u.protocol)?u.href:'';}catch{return '';}}
function imagenValida(x=''){
 if(typeof x!=='string')return '';
 const relative=x.replace(/^\/(?=assets\/)/,'');
 if(relative.startsWith('assets/')){
  try{const parts=relative.split('/').map(decodeURIComponent);if(parts.some(p=>!p||p==='.'||p==='..'||/[\\/\u0000-\u001f]/.test(p)))return '';return parts.map(encodeURIComponent).join('/');}catch{return '';}
 }
 return urlValida(x)||(/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(x)?x:'');
}
function validarDatos(d){if(!d||!colecciones.every(k=>Array.isArray(d[k])))throw Error('El archivo debe contener destinos, historias y gastronomía.');
const out={version:1};for(const k of colecciones){const ids=new Set();out[k]=d[k].map(x=>{if(!x||typeof x!=='object')throw Error('Entrada no válida.');const item={};for(const f of campos){if(x[f]!==undefined&&typeof x[f]!=='string')throw Error('Los campos deben ser texto.');item[f]=x[f]||'';}
if(!item.id||!item.titulo.trim()||ids.has(item.id))throw Error('Hay fichas sin título o con identificador duplicado.');ids.add(item.id);return item;});}return out;}
function leerDatos(){try{const s=localStorage.getItem(STORE_KEY);if(s)return validarDatos(JSON.parse(s));}catch(e){console.warn('No fue posible cargar los cambios locales.',e);}return validarDatos(window.CONTENIDOS);}
function guardarDatos(d){localStorage.setItem(STORE_KEY,JSON.stringify(validarDatos(d)));}
function mapaUrl(x){return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(x);}
function fotoHTML(item,clase=''){const src=imagenValida(item.imagen);return src?'<img class="'+clase+'" src="'+escapar(src)+'" alt="'+escapar(item.alt||item.titulo)+'" loading="lazy">':'<div class="no-photo">Sin fotografía</div>';}
function enlace(url,texto,clase=''){const u=urlValida(url);return u?'<a class="'+clase+'" href="'+escapar(u)+'" target="_blank" rel="noopener noreferrer">'+escapar(texto)+'</a>':'';}
function parrafos(texto){return String(texto||'').split(/\n+/).filter(Boolean).map(p=>'<p>'+escapar(p)+'</p>').join('');}
