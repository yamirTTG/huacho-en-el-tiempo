# Huacho en el Tiempo
**Guía de turismo, historia y patrimonio.** Versión inicial · diciembre de 2026.

## 1. Identidad
Nombre: Huacho en el Tiempo. Lema: Un lugar, mil historias.
Alcance inicial: ciudad de Huacho y atractivos vecinos de la provincia de Huaura y Norte Chico. Proyecto independiente, no oficial.
Paleta: azul océano #113D47, verde petróleo #367D7B, dorado arena #C58A42, marfil #FFFEFA, carbón #17353B.
Tipografía: Georgia para titulares y tipografía del sistema para el contenido. Logo original de sol y olas, construido en CSS.

## 2. Estructura de la web
Inicio / buscador → Destinos (búsqueda, filtros, lugar, ficha, fuente y enlace a Google Maps)
→ Historias (artículos) → Gastronomía → El proyecto → Fuentes y créditos.
El editor local está en `admin.html` y en el pie de página.

## 3. Abrir en Windows, sin pagar nada
1. Descomprime el ZIP en una carpeta de tu computadora.
2. Abre `index.html` con Edge o Chrome para ver la guía. El editor se abre en `admin.html`.
3. Para que el almacenamiento local funcione de forma consistente entre páginas, recomendamos abrir el proyecto con Visual Studio Code y un servidor local (por ejemplo, Live Server). Alternativa, si tienes Python: abre una terminal en la carpeta y ejecuta `python -m http.server 8000`; después visita `http://localhost:8000`. No cierres la terminal mientras editas.
No hay cuentas, librerías externas, bases de datos ni claves API. Los enlaces a fuentes y mapas requieren conexión.

## 4. Edita sin tocar código
* En el editor, selecciona Destinos, Historias o Gastronomía. Pulsa **Nueva ficha** o elige una ficha existente.
* Completa título, categoría, ubicación, descripción breve y texto completo. Para fotografías, usa una que hayas tomado, una con permiso o una foto reutilizable. Incluye autor, licencia, enlace a la foto y fuente documental.
* Guarda el borrador local. Verás el cambio al abrir la web en el mismo navegador y origen.
* **Exportar respaldo JSON** conserva una copia de todos tus contenidos; puedes importarla en otro navegador.
* **Exportar contenidos.js** crea el archivo listo para publicar. Reemplaza el archivo original con ese archivo.
* Si el navegador ya tiene un borrador antiguo, descarga un respaldo y usa **Restaurar versión inicial** para cargar la versión publicada actualizada.
* Si deseas publicar mediante ChatGPT Sites, adjunta contenidos.js en la conversación y solicita actualizar el sitio. Si tienes tu alojamiento propio, sube el archivo allí.

Aviso: localStorage tiene capacidad limitada y puede borrarse; guarda respaldos regularmente. Las fotos cargadas desde el editor se integran en el respaldo/archivo de contenidos y pueden ocupar espacio. Para muchas fotografías, guárdalas optimizadas en assets/, utiliza su ruta y publícalas junto al sitio. El editor no es un CMS autenticado ni modifica el servidor; cualquier visitante que acceda al editor solo cambia su copia local.

## 5. Archivos
- index.html: estructura y secciones.
- estilos.css: colores, tipografía y diseño adaptable.
- contenidos.js: todos los registros base.
- comun.js: validación, almacenamiento y utilidades compartidas.
- app.js: buscador, filtros, fichas y renderización.
- admin.html, admin.css, admin.js: editor local.
- assets/: fotografías optimizadas (WebP).

## 6. Publicación gratuita (GitHub Pages para contenido público)
1. Crea una cuenta gratuita en https://github.com/ y un repositorio público, por ejemplo huacho-en-el-tiempo.
2. Carga todos los archivos del ZIP, preservando la carpeta assets/, con index.html en la raíz.
3. Settings > Pages > Build and deployment > Source: Deploy from a branch > main > /(root) > Save.
4. GitHub mostrará la dirección de la página al completar el despliegue. No requiere dominio propio ni un servidor de pago.
5. Para publicar nuevas fichas, reemplaza contenidos.js y añade las fotos nuevas a assets/ cuando corresponda. Confirma el commit.
Consulta https://docs.github.com/es/pages/getting-started-with-github-pages/creating-a-github-pages-site y https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site.
GitHub Pages tiene términos y límites: es apropiado para una guía informativa, no como alojamiento gratuito de comercio electrónico u operaciones comerciales. Si el proyecto se monetiza, evaluar alojamiento adecuado. El dominio personalizado normalmente se compra aparte.

## 7. Crecimiento recomendado
Etapa 1: documentar 20–30 sitios con fotos propias, comprobar acceso, horarios, tarifas y fuentes. Incorporar mapas, recorridos y relatos breves.
Etapa 2: historias extensas, archivo fotográfico, entrevistas con consentimiento, agenda cultural y SEO (URLs permanentes, páginas individuales para cada lugar, metadatos y sitemap).
Etapa 3: CMS con autenticación, base de datos de fichas y almacenamiento de fotos para publicar desde cualquier equipo, permisos editoriales y copias de seguridad automáticas.
Etapa 4: rutas, directorio y patrocinios señalizados, turismo responsable y alianzas con actores locales.
No almacenar contraseñas ni información privada en archivos públicos.

## 8. Créditos
Todos los artículos y fichas incluyen enlaces a sus fuentes documentales. Los datos de acceso, horarios y tarifas no se han confirmado en campo; no se inventaron.
Imágenes: Wikimedia Commons; convertidas a WebP, redimensionadas y recortadas visualmente en la interfaz.
- malecon.webp: Ando21, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Malec%C3%B3n_Roca_-_Huacho.jpg
- hero.webp: Afrikaeditx, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2017_Playa_Huacho.jpg
- chorrillos.webp: Ditafel, CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Playa_Chorrillos_de_Huacho.jpg
- bandurria.webp: Santiago Rodríguez Campos, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Bandurria_sector_1.jpg
- huaura.webp: Håkan Svensson (Xauxa), CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Huaura_Balcony_Liberty.jpg
- albufera.webp: David Eche, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Centinela_silencioso_de_la_albufera.jpg
- vichama.webp: Burkhard Mücke, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Vichama_Kultur_Peru_02.jpg
- lachay.webp: Marlith Calderón Babilonia, CC BY 2.5 ES, https://commons.wikimedia.org/wiki/File:Lomas_de_Lachay.jpg
Licencias: https://creativecommons.org/licenses/by-sa/4.0/ · https://creativecommons.org/licenses/by-sa/3.0/ · https://creativecommons.org/licenses/by/2.5/es/
Los recursos fotográficos mantienen sus licencias; las versiones adaptadas respetan los términos aplicables.
