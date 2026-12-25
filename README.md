# Huacho en el Tiempo
**Guía de turismo, historia y patrimonio.** Versión 1.1 · gestión con Pages CMS · diciembre de 2026.

## 1. Identidad
Nombre: Huacho en el Tiempo. Lema: Un lugar, mil historias.
Alcance inicial: ciudad de Huacho y atractivos vecinos de la provincia de Huaura y Norte Chico. Proyecto independiente, no oficial.
Paleta: azul océano #113D47, verde petróleo #367D7B, dorado arena #C58A42, marfil #FFFEFA, carbón #17353B.
Tipografía: Georgia para titulares y tipografía del sistema para el contenido. Logo original de sol y olas, construido en CSS.

## 2. Estructura de la web
Inicio / buscador → Destinos (búsqueda, filtros, lugar, ficha, fuente y enlace a Google Maps)
→ Historias (artículos) → Gastronomía → El proyecto → Fuentes y créditos.
La entrada al panel administrativo está en `admin.html` y en el pie de página.

## 3. Administración con Pages CMS
1. En https://app.pagescms.org/ inicia sesión con GitHub y abre yamirTTG/huacho-en-el-tiempo en la rama main.
2. Selecciona Destinos turísticos, Historias de Huacho o Gastronomía. Añade una ficha, edita las existentes y guarda. El gestor escribe directamente los cambios en GitHub; consulta Actions para comprobar el despliegue automático.
3. En el campo Fotografía selecciona o sube archivos desde la biblioteca de medios. Completa autor y licencia; únicamente sube fotos propias, autorizadas o reutilizables. No inventes las atribuciones. La foto de Playa Chica que aportó el usuario tiene autoría pendiente de completar.
4. La configuración `.pages.yml` está en la raíz. Los datos están en `datos/destinos.json`, `datos/historias.json` y `datos/gastronomia.json`. La web carga estos tres archivos publicados; ya no utiliza borradores del almacenamiento del navegador. Para previsualizar localmente, ejecuta `python -m http.server 8000` desde la carpeta del proyecto y entra en http://localhost:8000; abrir index.html con doble clic no permite fetch de archivos JSON en los navegadores habituales.
5. Los archivos `contenidos.js` y `admin.js` anteriores pueden permanecer en el repositorio por compatibilidad y respaldo histórico, pero ya no son utilizados para publicar. `admin.html` permite abrir el panel nuevo y descargar un respaldo anterior del navegador, cuando existe.

## 4. Archivos principales
- `index.html`, `estilos.css`: estructura y diseño original.
- `app.js`, `comun.js`: lectura, filtros, fichas y utilidades.
- `datos/`: colecciones editables en JSON.
- `.pages.yml`: configuración del CMS.
- `assets/`: imágenes; la foto incluida en el archivo exportado para Playa Chica se ha extraído sin alterarla.
- `admin.html`: acceso a Pages CMS; no almacena credenciales.

## 5. Publicación gratuita
GitHub Pages ya está configurado para la rama main y la raíz del repositorio. Verifica el despliegue después de guardar en Pages CMS. Es apropiado para una guía informativa; evalúa otro alojamiento si el proyecto se convierte en una operación comercial. El dominio personalizado se compra aparte, si se desea. No almacenes contraseñas ni información privada en un repositorio público.

## 6. Crecimiento recomendado
Etapa 1: documentar 20–30 sitios con fotos propias, comprobar acceso, horarios, tarifas y fuentes. Incorporar mapas, recorridos y relatos breves.
Etapa 2: historias extensas, archivo fotográfico, entrevistas con consentimiento, agenda cultural y SEO (URLs permanentes, páginas individuales para cada lugar, metadatos y sitemap).
Etapa 3: evaluar roles editoriales, copias de seguridad y un sistema de datos más avanzado si la escala lo requiere.
Etapa 4: rutas, directorio y patrocinios señalizados, turismo responsable y alianzas con actores locales.
No almacenar contraseñas ni información privada en archivos públicos.

## 7. Créditos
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
Los recursos fotográficos mantienen sus licencias; las versiones adaptadas respetan los términos aplicables. Playa Chica: fotografía proporcionada por el usuario en el editor (autor y licencia pendientes de identificar). Verificar sus derechos antes de publicar.
