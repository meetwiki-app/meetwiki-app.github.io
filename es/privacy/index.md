---
title: "MeetWiki Política de privacidad"
lang: es
---

[English](/) · [简体中文](/zh-hans/) · [繁體中文](/zh-hant/) · [日本語](/ja/) · [한국어](/ko/) · [Español](/es/) · [Português (Brasil)](/pt-br/) · [Français](/fr/)

[MeetWiki](/es/) · [Soporte](/es/support/) · [Política de privacidad](/es/privacy/) · [Términos de uso](/es/terms/)

# Política de privacidad de MeetWiki

Fecha de entrada en vigor: 23 de diciembre de 2026
Desarrollador: Leon Liu
Contacto: meetwiki.app@outlook.com

MeetWiki es una app que graba reuniones en tu Mac, las transcribe y las convierte en notas. Esta política explica qué contenido maneja MeetWiki y adónde va.

## En resumen

MeetWiki no tiene servidores propios. Tus grabaciones, capturas, transcripciones, notas y base de conocimiento se guardan en tu propio Mac. El desarrollador no puede acceder a ellas y no recopila analíticas de uso.
El **texto** de tus reuniones y notas solo se envía a un servicio de modelos de IA después de que tú mismo lo hayas configurado y lo hayas aceptado. Las figuras de los documentos que importas también se le envían mientras “hacer que el modelo lea las figuras” está activado.

## Contenido que MeetWiki procesa en tu Mac

| Contenido | Cuándo se crea | Dónde se guarda |
|---|---|---|
| Grabaciones del micrófono | Cuando empiezas a grabar una reunión | La carpeta de datos de la app en este Mac |
| Audio del sistema (lo que dicen los demás participantes en una reunión en línea) | Cuando grabas una reunión en línea (si grabas varias reuniones a la vez, cada reunión graba el audio de su propia app; una reunión configurada para grabar todas las apps excluye las apps que graban las demás reuniones) | Igual |
| Capturas y, opcionalmente, una grabación de pantalla | Cuando las capturas programadas o la grabación de pantalla están activadas | Igual |
| Capturas de la cámara (pizarra, proyector) | Cuando eliges una cámara como fuente de imagen | Igual |
| Transcripciones, resultados de identificación de hablantes, texto reconocido en las capturas | Durante y después de la grabación, generados en el dispositivo | Igual |
| Notas, mapas mentales, tareas, entradas de la base de conocimiento | Después de generar las notas | Igual |
| Audio, video, imágenes, documentos y páginas web que importas | Cuando los importas | Igual |
| Notas que escribes y notas de voz que dictas con el micrófono (transcritas en el dispositivo) | Cuando las escribes o dictas | Igual (archivos Markdown en la carpeta “Notas”) |
| Huellas de voz (para reconocer a la misma persona en reuniones posteriores) | Cuando nombras a un hablante y eliges recordarlo | Igual |
| Claves API de servicios de modelos de IA | Cuando las introduces | El llavero de este Mac |

La conversión de voz a texto usa el reconocimiento de voz integrado en macOS. La identificación de hablantes usa modelos instalados con la app o descargados en tu Mac. Ambos se ejecutan en el dispositivo; las grabaciones nunca se suben.

De forma predeterminada, la carpeta de datos está dentro del contenedor propio de la app; puedes moverla a otra carpeta en Ajustes. El contenido desaparece cuando eliminas la carpeta de datos o desinstalas la app.

## Contenido que sale de tu Mac

**Enviado al servicio de modelos de IA que configuras.** Cuando generas notas, mapas mentales, tareas o entradas de la base de conocimiento, o usas Preguntas, MeetWiki envía el texto de la reunión al servicio de modelos que configuraste en Ajustes. Esto incluye:
la transcripción, el texto reconocido en capturas e imágenes (que puede incluir los nombres de los participantes que aparecen en la ventana de una app de reuniones), las notas que tomas durante la reunión, el título, el lugar y los participantes de la reunión, las notas existentes, las preguntas que escribes en Preguntas, y los nombres de las carpetas del catálogo, las etiquetas y las entradas de la base de conocimiento que ya hay en tu biblioteca (para que el modelo reutilice los mismos nombres; su contenido no se incluye).

Las notas que escribes tú se envían al mismo servicio de modelos en estos cuatro casos:

- Cuando usas una reescritura con IA (Pulir, Acortar, Expandir, Traducir chino ↔ inglés): el texto que seleccionaste o, si no hay nada seleccionado, la nota completa.
- Cuando haces una pregunta sobre una nota: el título y el texto completo de la nota, los resúmenes de las reuniones y documentos que enlaza y los nombres de las entradas de la base de conocimiento que enlaza (en una nota de reunión, también el resumen de esa reunión). Al responder, el modelo también puede buscar y leer otras reuniones y documentos de tu Mac, igual que en las preguntas sobre reuniones.
- Cuando organizas una nota: su título, fecha y texto, además de las etiquetas que ya hay en tu biblioteca y los nombres, tipos y alias de las entradas existentes de la base de conocimiento.
- Al terminar de dictar una nota de voz ("Corregir con IA al terminar", activado de forma predeterminada; puedes desactivarlo mientras dictas, y no se envía nada si está desactivado): el texto reconocido en ese dictado, junto con tu vocabulario personalizado y los nombres de las entradas de la base de conocimiento, para que el modelo pueda corregir errores de reconocimiento.

El audio en sí y las imágenes de tus notas nunca se envían.
**Las grabaciones, capturas, grabaciones de pantalla y fotos en sí nunca se envían.**

Hay una excepción: las figuras de los documentos que importas (páginas web y documentos). Mientras “Hacer que el modelo lea las figuras al organizar documentos” está activado (lo está de forma predeterminada y se puede desactivar en Ajustes > General) y tu modelo admite imágenes,
MeetWiki envía las figuras de ese documento (hasta 8 por documento) al mismo servicio de modelos para que pueda describir como texto la estructura de diagramas de topología, diagramas de arquitectura y diagramas de flujo. No se incluyen las capturas de reuniones ni las fotos que importas.
Para comprobar si un modelo admite imágenes, MeetWiki envía una pequeña imagen de prueba integrada que no contiene nada de tu contenido.

- Antes de enviar contenido a un servicio por primera vez, MeetWiki te lo explica y te pide tu consentimiento. Puedes retirarlo en Ajustes > Acerca de y privacidad.
- El contenido lo trata el proveedor que elegiste según su propia política de privacidad y sus propias condiciones. El desarrollador de MeetWiki no lo recibe ni lo ve, y no guarda tu clave API.
- Si usas un modelo que se ejecuta en tu Mac (por ejemplo, Ollama), el texto tampoco sale de tu Mac.

**Descarga de archivos de modelos.** Los modelos de identificación de hablantes se instalan con la app. Solo si falta un archivo de modelo o está dañado, la app lo vuelve a descargar de un sitio de alojamiento de modelos. Solo se descargan archivos y no se sube nada de tu contenido; como cualquier sitio web, el servidor ve tu dirección de red.

**Apertura de páginas web importadas.** Cuando importas un archivo de página web, MeetWiki lo muestra en segundo plano para leer su contenido, igual que haría un navegador, y la página puede cargar desde internet las imágenes y los scripts a los que hace referencia. No se usa ninguna información de inicio de sesión ni se guardan datos de navegación.

**Calendario y ubicación.** Con tu permiso, MeetWiki lee los próximos eventos del calendario del sistema para mostrar tus reuniones y rellenar el título y los participantes (solo lectura). La ubicación solo se usa para etiquetar las reuniones presenciales con el nombre de un lugar; solo se guarda el nombre del lugar. Ambos son opcionales y ninguno se envía al desarrollador. El nombre del lugar y los participantes forman parte de la información de la reunión y se envían junto con el texto de la reunión al servicio de modelos que configuraste cuando generas notas.

## Lo que MeetWiki no hace

- No recopila ni sube analíticas de uso ni informes de fallos, y no contiene anuncios ni código de seguimiento de terceros.
- No requiere una cuenta.
- No usa tu contenido para entrenar modelos. Si el proveedor de modelos que elegiste lo hace se rige por sus condiciones.

## Grabar a otras personas

MeetWiki te avisa antes de que empiece la grabación. Cuando grabas varias reuniones a la vez (Clon de reunión: hasta tres, una de las cuales puede ser presencial), el aviso vuelve a aparecer antes de que empiece cada reunión adicional (a menos que antes hayas elegido no volver a mostrarlo). Mientras se graban varias reuniones, MeetWiki silencia las que no estás escuchando, pero se siguen grabando y transcribiendo, y la barra de menús y la ventana muestran todas las reuniones que se están grabando. Si nadie habla durante mucho tiempo, MeetWiki te avisa y luego termina la grabación automáticamente. Antes de grabar lo que dicen otras personas, avísales y obtén su consentimiento. Las leyes sobre grabación varían según la jurisdicción, y eres responsable de asegurarte de que tienes permitido grabar.

## Compras dentro de la app

Las compras las procesa Apple. MeetWiki nunca recibe tus datos de pago; solo sabe por el sistema si una compra es válida.

## Menores

MeetWiki no está dirigida a menores de 13 años.

## Cambios en esta política

Si la política cambia de forma importante, el cambio se describirá en las notas de la versión de la app y en esta página, y se actualizará la fecha de entrada en vigor.

## Contacto

Preguntas sobre esta política: meetwiki.app@outlook.com

Para la versión de iPhone y iPad, consulta la [página en inglés](/privacy/).
