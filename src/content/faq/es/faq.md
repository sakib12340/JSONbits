---
locale: es
title: "FAQ de JSON: preguntas frecuentes | JSON Bits"
description: "Respuestas sobre JSON: qué es, cómo crear y abrir archivos, qué significa {} y cómo JSON Bits mantiene tus datos locales sin subirlos nunca."
faq:
  - q: "¿Qué es JSON y para qué se usa?"
    a: "JSON significa JavaScript Object Notation. Es una forma de texto compacta para representar datos como objetos, arrays, cadenas, números, booleanos y null. Se usa mucho porque es fácil de leer para las personas y fácil de generar para los programas, por eso aparece en APIs, archivos de configuración, registros y datos que intercambian servicios."
  - q: "¿Cómo creo un archivo JSON?"
    a: "Crea un archivo de texto y guárdalo con la extensión .json. Escribe un objeto o un array como valor principal, usa comillas dobles para los nombres y las cadenas, separa los miembros con comas y no añadas comentarios ni comas finales. Después puedes pegarlo en Validador JSON para comprobarlo."
  - q: "¿Qué es un archivo JSON?"
    a: "Un archivo JSON es un archivo de texto cuyo contenido sigue la sintaxis JSON. Suele terminar en .json y puede contener un objeto, un array o un solo valor. A pesar del nombre, no es código ejecutable y no está limitado a JavaScript; casi cualquier lenguaje puede leerlo y escribirlo."
  - q: "¿Qué es el formato JSON?"
    a: "El formato JSON son las reglas de RFC 8259 y ECMA-404: los datos se escriben como objetos, arrays y valores; las claves y las cadenas usan comillas dobles; los números, true, false y null van sin comillas; y se permiten espacios entre tokens. Un documento que sigue esas reglas es JSON válido."
  - q: "¿Cuál es la sintaxis de JSON?"
    a: "La sintaxis de JSON usa llaves para los objetos, corchetes para los arrays, dos puntos entre clave y valor, y comas entre miembros. Las claves y las cadenas deben ir entre comillas dobles. JSON no admite comentarios, comas finales, cadenas con comillas simples ni claves sin comillas."
  - q: "¿Qué significa {} en JSON?"
    a: "Un par de llaves vacío significa un objeto vacío: un objeto sin pares clave-valor. Las llaves con contenido, como {\"name\": \"Ada\"}, describen un objeto. Los corchetes describen un array, así que [] es un array vacío."
  - q: "¿Cómo abro un archivo JSON?"
    a: "Abre el archivo .json con cualquier editor de texto, editor de código o con el Visor JSON de JSON Bits. Para explorar la estructura en lugar de leer líneas de texto, pega o arrastra el archivo al visor y despliega el árbol. Para comprobar si es válido, usa primero el Validador JSON."
  - q: "¿Para qué sirve un visor JSON?"
    a: "Un visor JSON convierte el texto en un árbol que puedes desplegar para explorar objetos y arrays anidados, ver tipos y recuentos, buscar claves, copiar rutas y leer un documento grande sin recorrer miles de líneas."
  - q: "¿JSON Bits sube mi JSON a algún servidor?"
    a: "No. Todas las herramientas funcionan dentro de la pestaña del navegador. Los archivos se leen con la API de archivos, se procesan en un Web Worker y nunca se envían a un servidor. El sitio no tiene endpoint de subida, analítica, anuncios ni una política de seguridad que permita conexiones salientes."
  - q: "¿Qué guarda JSON Bits en mi dispositivo?"
    a: "Solo dos preferencias: el tema elegido y la última sangría usada. El botón Enviar a guarda brevemente el documento en sessionStorage para que la siguiente herramienta lo lea una vez y lo borre. El contenido nunca se escribe en localStorage, IndexedDB ni cookies."
  - q: "¿Qué tamaño de archivo puedo procesar?"
    a: "La entrada de menos de 1 MB se formatea mientras escribes. Los archivos más grandes usan un botón con progreso, y los que superan 4 MB muestran un panel para archivos grandes. Por encima de 50 MB aparece una advertencia y el proceso se detiene a 100 MB para mantener la pestaña fluida."
  - q: "¿El formateo cambia los números grandes?"
    a: "No. El formateador y el minificador trabajan con tokens y conservan el texto original del número. Un entero de 64 bits como 9007199254740993 y un decimal de alta precisión como 4.999999999999999 no se redondean."
  - q: "¿El decodificador JWT verifica la firma?"
    a: "No. Solo decodifica la cabecera y la carga en base64url para que puedas leer los claims y la caducidad. Avisa si el algoritmo es none, si falta la firma o si el token ha caducado, pero decodificar no demuestra que el token sea auténtico."
  - q: "¿Hay anuncios o rastreadores en JSON Bits?"
    a: "No. El sitio no incluye anuncios, analítica, rastreadores, scripts de terceros, fuentes externas ni píxeles de seguimiento. Todos los recursos se sirven desde el mismo origen y la política de privacidad explica qué ocurre localmente y qué metadatos de petición puede registrar el alojamiento."
---

JSON es el formato de texto que hay detrás de casi todas las respuestas de las APIs modernas. Si alguna vez has copiado una respuesta del navegador, editado un archivo de configuración o desplegado un árbol en una herramienta de desarrollo, ya te has encontrado con él. Esta página responde a las preguntas más frecuentes y explica cómo se aplican en JSON Bits.

## Una idea rápida

Un documento JSON se compone de valores. Un valor puede ser un objeto, un array, una cadena, un número, `true`, `false` o `null`. Un objeto es un conjunto de valores con nombre entre llaves. Un array es una lista ordenada entre corchetes. Todo lo demás es un valor único. Con esas tres formas, la mayor parte del JSON resulta fácil de leer.

Los espacios no forman parte del significado. Las líneas nuevas y la sangría ayudan a las personas, pero un minificador puede quitarlas sin cambiar los datos. Por eso un documento formateado y su versión compacta son equivalentes. JSON no admite comentarios: si necesitas explicar un campo, hazlo fuera del archivo o en otro documento.

## Dónde aparece JSON

Las APIs usan JSON porque encaja con las estructuras de datos que ya tienen la mayoría de los lenguajes. Los archivos de configuración lo usan porque se lee sin un analizador especial. Los registros y las canalizaciones de streaming suelen usar JSON Lines, donde cada línea es un valor JSON independiente. JSON Bits tiene herramientas específicas para JSON Lines y convertidores para CSV, YAML y XML.

## Cómo encaja esto con JSON Bits

Cada página de herramienta incluye sus propias preguntas frecuentes para esa utilidad concreta. Esta página es el punto de partida para las preguntas generales sobre JSON y sobre la privacidad del sitio. Si necesitas corregir un error concreto, las guías de Aprender cubren problemas habituales como un token inesperado, la precisión de números y la conversión de JSON a CSV.

## Una nota sobre la precisión

El JSON válido es estricto: una coma mal puesta o un comentario de más hacen que todo el documento deje de ser válido. JSON Bits indica la línea, la columna y una pista en lenguaje claro en lugar de un error genérico, y la herramienta de reparación puede corregir errores habituales como comas finales, comillas simples, comillas tipográficas, claves sin comillas, comentarios y literales de Python. Revisa el cambio antes de aceptarlo, porque una corrección puede ser técnicamente correcta y aun así no decir lo que querías.
