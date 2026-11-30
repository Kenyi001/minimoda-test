# Práctica clase 01: casos del registro de MiniModa con IA

**Sitio:** https://minimoda-navy.vercel.app/registro

## 1. Preparación
- Navegador y fecha: el recorrido del formulario lo hice el sábado 28 de noviembre de 2026, en Chrome 156. La sesión de Gemini fue el lunes 30 de noviembre de 2026, en Chrome en Linux, con el modelo que la app muestra como «Neon» (cuenta Gemini Pro). La corrida la ejecutó mi asistente de IA con mi cuenta, igual que el resto de las prácticas de este repo. Capturas y resumen: `evidencias/gemini/` (`01-pregunta1.png` a `05-modo2-prompt.png` y `respuestas.md`).
- Lo que vi al recorrer el formulario: Nombre, Email, Contraseña (hint "Mínimo 8 caracteres."), Confirmar contraseña, Edad (hint "Número entero entre 13 y 120."), País (Argentina, Chile, Uruguay, Paraguay, Bolivia, Perú, Colombia, México, España), checkbox "Acepto los términos y condiciones" y botón "Crear cuenta". Ningún campo tiene `*` ni placeholder. Captura: `evidencias/01-registro-vacio.png`.

## 2. Superficie elegida
- Elegí (chat o cowork): chat normal de Gemini en gemini.google.com. Después usé Canvas como segunda superficie, para comparar.
- Por qué: el chat me sirvió para las 3 preguntas y el primer prompt de casos, porque ahí Gemini devolvió reglas concretas de la página. Canvas lo usé solo para la comparación que pide la guía.

## 3. Preguntas a Gemini
| # | Pregunta | Respuesta (resumen) | ¿Acierto o error/invento? |
|---|----------|---------------------|---------------------------|
| 1 | ¿Qué campos pide el formulario de registro de https://minimoda-navy.vercel.app/registro? | Nombró Nombre, Email, Contraseña (mín. 8), Confirmar contraseña, Edad (entero 13-120), País (los 9: Argentina, Chile, Uruguay, Paraguay, Bolivia, Perú, Colombia, México y España) y el checkbox de términos. | **Acierto.** Coincide con el formulario real (`evidencias/01-registro-vacio.png` y el HTML del 30/11/2026). Captura: `evidencias/gemini/01-pregunta1.png`. |
| 2 | ¿Cuál es el largo mínimo de la contraseña y qué edad se permite? | Contraseña: mínimo 8 caracteres. Edad: número entero entre 13 y 120. | **Acierto.** Los hints dicen eso, y el JS rechaza `length < 8` y edad `< 13` o `> 120`. Captura: `evidencias/gemini/02-pregunta2.png`. |
| 3 | ¿Qué pasa si no acepto los términos? | No deja completar el registro y muestra un error de validación pidiendo aceptar los términos. No citó el texto exacto. | **Acierto** en el comportamiento. El texto real es «Debés aceptar los términos.» (y arriba «Revisá los campos marcados.»). Captura: `evidencias/gemini/03-pregunta3.png`. |

- Un acierto: las 3 preguntas del chat coincidieron con la página (campos, mín. 8, edad 13-120 y bloqueo sin términos).
- Un error o invento: en esas 3 preguntas no inventó. El invento apareció en Canvas: asumió edad mínima 18 (y, como conjetura, contraseña de 6 u 8 y nombre de 2 a 50-100 caracteres). En la app, con 17 se registra ([issue #19](https://github.com/Simonethg/minimoda-test/issues/19) en el repo del equipo; los criterios HIST-12 decían 18, el formulario dice 13 a 120). Canvas lo marcó «A VERIFICAR», pero la regla que propuso no es la de la página.

## 4. Primer modo
- Superficie y modo: chat normal de Gemini (la misma conversación de las 3 preguntas). Modelo mostrado: Neon.
- Prompt usado: el de la plantilla (QA del registro, 6 casos con título, precondiciones, pasos, resultado esperado, prioridad y tipo; "A VERIFICAR" si no sabe el texto exacto).
- Qué devolvió: una tabla de reglas (contraseña: 7 inválido, 8 válido; edad: 12 inválido, 13 a 120 válido, 121 inválido; 9 países; términos obligatorios) y 6 casos: TC-01 alta exitosa (Lucía Gómez, Bolivia, 28), TC-02 contraseña de 7, TC-03 no coinciden, TC-04 edad 12, TC-05 edad 120, TC-06 sin términos. Los textos exactos de error y la longitud del nombre los dejó en «A VERIFICAR», que está bien. Las reglas concretas que sí afirmó coinciden con el JS de `/registro` (el nombre solo exige que no quede vacío después del trim; no hay mínimo ni máximo de caracteres). Captura: `evidencias/gemini/04-modo1-prompt.png`. Resumen: `evidencias/gemini/respuestas.md`.

## 5. Otra superficie: comparación en 3 líneas
1. Velocidad: no cronometré. El chat contestó en un bloque corto; Canvas armó un documento más largo («Plan de Pruebas QA - Registro Minimoda») y se tomó más ida y vuelta. Captura: `evidencias/gemini/05-modo2-prompt.png`.
2. Calidad de los casos: el chat salió más aterrizado (límites reales de contraseña y edad, los 9 países, casos de 7 caracteres, edad 12 y 120). Canvas armó casos útiles en general (formulario vacío, email sin `@`, nombre con espacios) pero partió de reglas genéricas (edad 17/18).
3. Cuántas cosas inventó: Canvas admitió que no pudo acceder a la página en vivo y marcó casi todas las reglas como «A VERIFICAR», así que quedó menos anclado. Aun así conjeturó edad mínima 18, contraseña de 6 u 8 y largo de nombre 2 / 50-100. El chat dio valores concretos que, al verificarlos el 30/11/2026 contra el HTML/JS y las capturas de `evidencias/`, sí coinciden con la app; los mensajes los dejó en «A VERIFICAR».

## 6. Mis 3 mejores casos (cargados en Qase, proyecto MiniModa)
Revisados contra la página real el 28/11/2026 (el caso 3 también el 30/11/2026) y contra el JS de `/registro` el 30/11/2026. El 30/11/2026 los cargué en mi proyecto privado de Qase **MM** (MiniModa): https://app.qase.io/project/MM, suite «Clase 1 · Registro». Los IDs reales son **MM-1**, **MM-2** y **MM-3** (en el ejemplo de la profe, en `evidencias/ejemplo-profe/`, se numeraban MM-4, MM-5 y MM-6; esas capturas no son las mías). Suite: `evidencias/qase-suite-casos.png`. Los enlaces de Qase son privados: hay que entrar con mi cuenta para verlos.

### Caso 1: Registro: alta exitosa con datos válidos
- Tipo / prioridad: functional / high
- Precondiciones: Estar en https://minimoda-navy.vercel.app/registro con el formulario vacío.
- Pasos:
  1. Nombre: `Ana Prueba`
  2. Email: `ana.prueba+01@example.com`
  3. Contraseña y Confirmar contraseña: `Prueba123!`
  4. Edad: `18`
  5. País: `Bolivia`
  6. Marcar "Acepto los términos y condiciones"
  7. Clic en "Crear cuenta"
- Resultado esperado: Aparece arriba el mensaje verde "¡Registro exitoso! Bienvenido/a a MiniModa, Ana Prueba. Te enviamos un email de bienvenida (ver Bandeja)." y no se muestra ningún error.
- Evidencia de la página: `evidencias/07-registro-exitoso.png`. Evidencia de Qase: `evidencias/qase-MM-1-alta-exitosa.png` (MM-1, functional, high).

### Caso 2: Registro: contraseña de 7 caracteres (límite inferior - 1)
- Tipo / prioridad: boundary / high
- Precondiciones: Formulario de registro vacío.
- Pasos:
  1. Completar todos los campos con datos válidos (como en el Caso 1).
  2. Contraseña y Confirmar contraseña: `Prueba1` (7 caracteres)
  3. Clic en "Crear cuenta"
  4. Repetir con `Prueba12` (8 caracteres)
- Resultado esperado: Con 7 caracteres no registra, arriba dice "Revisá los campos marcados." y bajo Contraseña "La contraseña debe tener al menos 8 caracteres.". Con 8 caracteres no aparece error de contraseña.
- Evidencia de la página: `evidencias/04-password-7.png`. Evidencia de Qase: `evidencias/qase-MM-2-password-7-caracteres.png` (MM-2, high).

### Caso 3: Registro: edad fuera de rango (12 y 121)
- Tipo / prioridad: boundary / medium
- Precondiciones: Formulario de registro vacío.
- Pasos:
  1. Completar todos los campos con datos válidos (como en el Caso 1).
  2. Edad: `12` y clic en "Crear cuenta"
  3. Cambiar Edad a `121` y clic en "Crear cuenta"
  4. Cambiar Edad a `13` y luego a `120`
- Resultado esperado: Con 12 y 121 no registra y bajo Edad aparece "La edad debe estar entre 13 y 120.". Con 13 y 120 se acepta sin error de edad.
- Evidencia de la página: `evidencias/registro-edad-12.png` (edad 12 → «La edad debe estar entre 13 y 120.», sin registro; 30/11/2026). Las pruebas de 121, 13 y 120 las confirmé en el JS de la página el 30/11/2026 (`t < 13 || t > 120`); no tengo captura de esas tres. Evidencia de Qase: `evidencias/qase-MM-3-edad-fuera-de-rango.png` (MM-3, medium).

### Hallazgo extra (posible bug)
- Registrar dos veces el mismo email (`ana.prueba+64703@example.com`) muestra otra vez "¡Registro exitoso!" sin ningún aviso de email duplicado.
- Otros mensajes verificados: email `ana.prueba@` muestra "El formato de email no es válido."; contraseñas distintas muestran "Las contraseñas no coinciden."; edad `12.5` muestra "La edad debe ser un número entero."; formulario vacío muestra un error obligatorio por campo (`evidencias/02-errores-form-vacio.png`).
- Relacionado con el invento de Canvas (edad mín. 18): con edad 17 el registro sale exitoso. Está documentado en [clase-05-onboarding](../clase-05-onboarding/) y en el [issue #19](https://github.com/Simonethg/minimoda-test/issues/19) del repo del equipo (los criterios HIST-12 decían 18; el formulario dice 13 a 120).

## 7. Mapa del harness
| Pieza | En lo que usé |
|-------|---------------|
| Modelo | Gemini (en la UI se ve la etiqueta «Neon»; cuenta Pro) |
| App | Gemini web (gemini.google.com) |
| Harness | La interfaz de chat y de Canvas de Gemini, más el navegador |
| MCP | Ninguno en esta práctica (el MCP entra en la Clase 2) |
| Skill | Ninguna. Canvas lo usé como herramienta de la app, no como skill |

## 8. Entrega
- Link de tu repo (pegalo también en el Telegram): https://github.com/Kenyi001/minimoda-test
- Pegar el link en el Telegram del curso: **PENDIENTE** (lo tengo que hacer yo).
