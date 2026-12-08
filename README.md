# Geo English Lab

Geo English Lab es una plataforma de práctica de inglés técnico para profesionales de geología, minería y metalurgia. Combina instrucciones en español con documentos de trabajo en inglés para practicar tareas como describir un testigo de perforación, entregar un turno de acarreo o explicar una caída en la recuperación de cobre.

**[Abrir Geo English Lab en PC o celular](https://kevinalexandr19.github.io/geo-english-lab/)**

## Qué puedes practicar

La plataforma reúne **265 términos, doce lecturas y seis casos prácticos**. Puedes empezar por el tema que más se acerque a tu trabajo.

| Tema | Documento del caso | Qué practicarás en inglés |
| --- | --- | --- |
| Minerales, rocas y estructuras geológicas | Registro de testigos | Describir una veta de cuarzo y distinguir una observación de una identificación mineral tentativa. |
| Exploración mineral | Resumen de ensayes de un sondaje | Comunicar la ley y la longitud de un intervalo e indicar cuándo se desconoce el espesor verdadero. |
| Operación minera | Registro de despacho a cielo abierto | Entregar el turno con el origen, el destino y el tonelaje del mineral. Confirmar una hora por radio. |
| | Inspección de pre-turno en interior mina | Informar un peligro, la acción tomada y la condición para volver a entrar. |
| Procesamiento y metalurgia | Informe de flotación por turno | Comparar la recuperación de cobre, expresar un cambio en puntos porcentuales y pedir el dato pendiente. |
| | Registro de reactivos de flotación | Relacionar un cambio de ley con la hora de un evento y pedir una medición sin suponer la causa. |

## Una primera sesión

1. **Elige un tema y abre «Caso práctico».** Lee el documento, responde las preguntas y prepara una entrega breve, escrita o en voz alta. Al terminar, compárala con la respuesta modelo.
2. **Practica la habilidad que necesites reforzar.** Usa *Listening* para dictado, *Speaking* para pronunciación y *Writing* para traducir o completar frases. En *Reading* encontrarás lecturas técnicas con preguntas de comprensión.
3. **Vuelve al vocabulario del caso.** Consulta una palabra en el glosario, identifícala en un diagrama o practícala con tarjetas. El modo *Mixto* combina varios tipos de ejercicio.

Por ejemplo, en el caso de flotación, la recuperación pasa del 90 % al 87 %. Una forma de comunicar el cambio durante el relevo es *“Copper recovery fell from 90% to 87%, a drop of three percentage points.”*

## Uso y acceso

La página funciona en el navegador sin registro. El progreso de vocabulario y lecturas se guarda en el navegador que utilizas. La disponibilidad de voces y del reconocimiento de voz depende del navegador y del dispositivo.

GitHub Pages publica la aplicación desde `main`.

## Editar el contenido

El contenido está separado del código, así que no hace falta tocar la lógica para añadir términos, lecturas o casos:

| Archivo | Contiene |
| --- | --- |
| [`data/terms.js`](./data/terms.js) | Términos del vocabulario |
| [`data/readings.js`](./data/readings.js) | Lecturas y sus ejercicios |
| [`data/cases.js`](./data/cases.js) | Casos prácticos, uno por tema |
| [`data/units.js`](./data/units.js) | Temas y categorías, con sus colores |
| [`js/diagrams.js`](./js/diagrams.js) | Diagramas SVG dibujados con código |
| [`js/app.js`](./js/app.js), [`css/styles.css`](./css/styles.css) | Lógica y estilos de la aplicación |

Cada archivo de `data/` explica sus campos al inicio. El campo `id` de términos y lecturas guarda el progreso de cada persona: no lo cambies una vez publicado.

Después de editar, abre [`check.html`](./check.html) en el navegador. Muestra errores (por ejemplo, una lectura que enlaza un término inexistente o una frase de ejemplo que no contiene su término) y un resumen del contenido por tema. No necesita instalación: tanto `index.html` como `check.html` funcionan abiertos directamente desde el disco.
