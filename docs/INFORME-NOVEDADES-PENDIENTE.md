# Informe de impacto · lote c3e5c4c → efa469e (desplegado a 29/11/2026)

Publicadas en `/novedades/` 2 entradas: Portfolio F3 (29/11) y arreglos de Archivos (24–25/11).
No llevan entrada: reels remates (23/11, placa del logo y «Verlo en Archivos»), archivos versionado
(nada visible) y el logo de la puerta (29/11, solo se notaba en redes que bloquean R2).

## Corregido ya
- Soporte: perfil-publico (páginas, interruptor «Web pública activa», Estilo, diseño en el editor de
  Inicio), portfolio, logo-y-marca, activa-o-publica, el-panel-por-dentro, planes-y-precios (dos filas
  nuevas). `soporte-indice.py` lista ya `paginas-del-portfolio` en «Diseño y marca».
- Web: /portfolio/ y /en/portfolio-website/ (sección Páginas, FAQ, interruptor), tarjetas de planes
  (Autor: ordenar y ocultar; Estudio: páginas propias) en ES y EN, FAQ de /freelance/ (ES y EN).

## Pendiente (para después)
- Tablas de comparativas: «Web pública» de Positiva no menciona las páginas propias.
- Literales de Estilo en perfil-publico se han reducido a lo comprobado en el código; revisar en pantalla.

---

# Informe de impacto · lote 783e41b → c3e5c4c (desplegado a 23/11/2026)

Publicadas en `/novedades/` **20 entradas nuevas** (8 de octubre y 12 de noviembre, contando la de
reels del 23/11). Fecha de cada entrada = fecha de despliegue a producción según los partes del repo
(`DESPLIEGUE-*.md`, commits «Parte… EN PRODUCCIÓN», `PROMPTS-DISENOS-V2.md`).

Ojo con el rango para la próxima vez: `git log --first-parent` NO ve lo que entró en main por el
segundo padre de `f5f284c` (merge de main en feat/borrado-cuenta-admin, 02/11): V2-4e, v2-4l/4n y el
lote pequeño del 01–02/11. Hay que leer también `783e41b..f5f284c^2`.

Este flujo NO ha tocado `/soporte/`. La landing sí se ha corregido (abajo).

## Corregido ya en la landing
- /galerias/ y /en/client-galleries/: «Siete portadas» → nueve.
- /revision-video/, /en/video-review/ y la tabla Positiva vs Arcadina: Vitrina, Cartel y Estreno ya no
  se eligen; los diseños de vídeo que se ofrecen son Integrados, Pantalla completa, Montaje y Videoteca.

## Pendiente en la landing (decisión de Rodrigo)
- «hasta 150 GB por archivo» (solicitudes) en positiva-vs-dropbox y positiva-vs-google-drive (ES y EN) y
  en las alternativas EN (dropbox-replay, vimeo, wetransfer, frame-io, pic-time, pixieset). El límite
  real es ~928 GiB desde el 20/11. Decidir qué cifra se anuncia.
- /freelance/: «cuatro páginas con tu nombre»: en Autor y Estudio se pueden ocultar y reordenar.

## Artículos de soporte a revisar (afirmación concreta)

Diseño de galería (21–30/10, 01/11)
- **disenos-de-galeria** — el más desfasado: «Catálogo de las siete portadas» (son nueve, con Banda y
  Aire); «Al pulsar sobre una opción el cambio se guarda de inmediato» (la previa guarda con «Guardar»);
  «Solo tres portadas reproducen el clip: Overlay, Foto Top y Magazine» (también Editorial, Split y
  Cartel); Cartel «Es la única en la que puedes elegir el tamaño de la fotografía» (también Editorial y
  Banda); faltan entrada del hero, peso del título, ajustes por portada, cuadrícula por momento, espacio y
  tamaño; Overlay ajusta ya el color del título sobre fotos claras.
- **disenos-de-video** — «Vitrina (por defecto)» (en galerías nuevas es Integrados); «Los seis diseños
  disponibles» (Vitrina, Cartel y Estreno ya no se ofrecen); el alta ya no trae selector de vídeo.
- **momentos** y **subir-fotos-y-videos** — «Un vídeo no entra en ningún momento… un momento agrupa
  fotografías y solo fotografías»: FALSO desde el 22/10.
- **orden-de-las-fotos** — «No ordena los vídeos… pestaña Vídeos»: con Integrados se intercalan; falta
  «Ordenar» en la previa.
- **los-pasos-de-una-galeria**, **crear-tu-primera-galeria**, **crear-una-galeria** — pestaña Vídeos,
  «se guarda de inmediato», previa, selector de vídeo del alta.
- **tema-y-tipografia** — el bloque avanzado tiene ahora también «Peso del título»; falta Estilo en la previa.

Revisión y avisos (21/10, 15/11)
- **caducidad-de-galeria** — «Tu cliente no recibe ninguno»: falso si hay cliente marcado en Datos.
- **comentarios-en-el-panel**, **favoritas-del-cliente** — avisos al cliente y a los participantes del
  hilo; dónde se apunta el email del cliente (bloque Cliente de Datos).
- **como-funciona-la-revision**, **revisor-marcar-y-comentar-fotos**, **revisor-comentar-video** — falta
  la aprobación por pieza; revisor-comentar-video solo describe el botón de la barra y la tecla C, falta
  el botón grande «Comentar en…» bajo el vídeo.

Portfolio (21/10)
- **perfil-publico** — «siempre las mismas cuatro páginas»: falso en Autor y Estudio; «Portfolio →
  Diseño» ahora es la raíz «Portfolio».
- **portfolio**, **el-panel-por-dentro** — Páginas y Biblioteca con página propia.

Vídeo compartido e insertado (15/11)
- No hay artículo. **enlace-de-cliente**, **permisos-de-descarga**, **revocar-un-enlace**: falta que el
  cliente puede crear un enlace /v/ por vídeo (encendido por defecto) y cómo se revoca o se apaga.

Archivos (15/11)
- **compartir-un-archivo-suelto** — botón visible «Compartir esta carpeta»; «Reemplazar archivo…»
  mantiene el enlace (ningún artículo lo cuenta).
- **que-ve-quien-recibe-tu-enlace** — «En el móvil, este botón queda fijo al pie»: la barra va ahora
  arriba; lista de 50 en 50 con «Mostrar más».

Subidas y borrados (02/11, 15/11, 20/11, 21/11)
- **subida-interrumpida**, **archivos-que-no-suben** — recuadro «Subida fallida» con Eliminar/Volver a subir.
- **subir-a-una-solicitud** — «un solo archivo de más de 150 GiB»: ahora ~928 GiB y otro texto de error.
- **borrar-una-galeria** — caso del borrado a medias («La galería no se ha borrado: quedan…»); cerrar la
  pestaña ya no deja fotos rotas.
- **galeria-lenta** — galerías muy largas en iPhone.

Cuenta (15/11)
- Hueco: ningún artículo explica la sección Seguridad (cambiar contraseña, cerrar todas las sesiones).

Ayuda contextual y planes (16/11)
- **analitica** — «Sin uno de esos dos planes, el paso Analítica no aparece… No se muestra con un aviso
  de plan: no está»: FALSO, en Gratis aparece en gris con candado y «Autor».
- **los-pasos-de-una-galeria**, **el-panel-por-dentro** — paso Analítica en gris; botón «Ayuda» en la barra.
- **pedir-archivos**, **archivos-y-carpetas** — en Gratis y Autor ahora sale una línea explicando que es
  del plan Estudio, no solo desaparece.
- Los 68 «?» del panel apuntan a slugs de `frontend/src/ayuda/slugsSoporte.json`: no renombrar artículos.

iPhone (16/11)
- **permisos-de-descarga**, **no-puedo-descargar** — falta todo el caso iOS: guardar en Fotos por tandas,
  vídeo de más de 200 MB a Archivos.

## Sin publicar, por confirmar
- Arreglo de la contraseña del enlace (abrir una galería con contraseña ya no gastaba intentos; tope 5→20):
  en producción como tarde el 15/11, sin parte con fecha. Si Rodrigo lo confirma, entrada «Arreglo».
- Borrado de cuenta: solo en /paneladmin; el panel sigue diciendo que no es autoservicio.
