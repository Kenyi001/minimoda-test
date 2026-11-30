# Práctica clase 01: casos del registro de MiniModa con IA

**Sitio:** https://minimoda-navy.vercel.app/registro

## 1. Preparación
- Navegador y fecha: Chrome 156, sábado 28 de noviembre de 2026.
- Lo que vi al recorrer el formulario: Nombre, Email, Contraseña (hint "Mínimo 8 caracteres."), Confirmar contraseña, Edad (hint "Número entero entre 13 y 120."), País (Argentina, Chile, Uruguay, Paraguay, Bolivia, Perú, Colombia, México, España), checkbox "Acepto los términos y condiciones" y botón "Crear cuenta". Ningún campo tiene `*` ni placeholder. Captura: `evidencias/01-registro-vacio.png`.

## 2. Superficie elegida
- Elegí (chat o cowork): PENDIENTE (chat o cowork)
- Por qué: PENDIENTE

## 3. Preguntas a Gemini
| # | Pregunta | Respuesta (resumen) | ¿Acierto o error/invento? |
|---|----------|---------------------|---------------------------|
| 1 | ¿Qué campos pide el formulario de registro de https://minimoda-navy.vercel.app/registro? | PENDIENTE | PENDIENTE (lo real: los 7 campos + checkbox de arriba) |
| 2 | ¿Cuál es el largo mínimo de la contraseña y qué edad se permite? | PENDIENTE | PENDIENTE (lo real: mínimo 8; edad entera de 13 a 120) |
| 3 | ¿Qué pasa si no acepto los términos? | PENDIENTE | PENDIENTE (lo real: no registra y muestra "Debés aceptar los términos.") |

- Un acierto: PENDIENTE
- Un error o invento: PENDIENTE

## 4. Primer modo
- Superficie y modo: PENDIENTE
- Prompt usado: el de la plantilla (QA del registro, 6 casos con título, precondiciones, pasos, resultado esperado, prioridad y tipo; "A VERIFICAR" si no sabe el texto exacto).
- Qué devolvió: PENDIENTE

## 5. Otra superficie: comparación en 3 líneas
1. Velocidad: PENDIENTE
2. Calidad de los casos: PENDIENTE
3. Cuántas cosas inventó: PENDIENTE

## 6. Mis 3 mejores casos (para cargar en Qase, proyecto MiniModa)
Revisados contra la página real el 28/11/2026 (el caso 3 también el 30/11/2026). **PENDIENTE:** cargarlos en mi Qase y subir la captura de la suite (`evidencias/qase-suite-casos.png`) y de cada caso. Las capturas de `evidencias/ejemplo-profe/` son el ejemplo de la profe, no las mías.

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
- Evidencia: `evidencias/07-registro-exitoso.png`

### Caso 2: Registro: contraseña de 7 caracteres (límite inferior - 1)
- Tipo / prioridad: boundary / high
- Precondiciones: Formulario de registro vacío.
- Pasos:
  1. Completar todos los campos con datos válidos (como en el Caso 1).
  2. Contraseña y Confirmar contraseña: `Prueba1` (7 caracteres)
  3. Clic en "Crear cuenta"
  4. Repetir con `Prueba12` (8 caracteres)
- Resultado esperado: Con 7 caracteres no registra, arriba dice "Revisá los campos marcados." y bajo Contraseña "La contraseña debe tener al menos 8 caracteres.". Con 8 caracteres no aparece error de contraseña.
- Evidencia: `evidencias/04-password-7.png`

### Caso 3: Registro: edad fuera de rango (12 y 121)
- Tipo / prioridad: boundary / medium
- Precondiciones: Formulario de registro vacío.
- Pasos:
  1. Completar todos los campos con datos válidos (como en el Caso 1).
  2. Edad: `12` y clic en "Crear cuenta"
  3. Cambiar Edad a `121` y clic en "Crear cuenta"
  4. Cambiar Edad a `13` y luego a `120`
- Resultado esperado: Con 12 y 121 no registra y bajo Edad aparece "La edad debe estar entre 13 y 120.". Con 13 y 120 se acepta sin error de edad.
- Evidencia: `evidencias/registro-edad-12.png` (edad 12 → «La edad debe estar entre 13 y 120.», sin registro; 30/11/2026)

### Hallazgo extra (posible bug)
- Registrar dos veces el mismo email (`ana.prueba+64703@example.com`) muestra otra vez "¡Registro exitoso!" sin ningún aviso de email duplicado.
- Otros mensajes verificados: email `ana.prueba@` muestra "El formato de email no es válido."; contraseñas distintas muestran "Las contraseñas no coinciden."; edad `12.5` muestra "La edad debe ser un número entero."; formulario vacío muestra un error obligatorio por campo (`evidencias/02-errores-form-vacio.png`).

## 7. Mapa del harness
| Pieza | En lo que usé |
|-------|---------------|
| Modelo | PENDIENTE (ej. Gemini 2.5 Flash / Pro, el que salga en la app) |
| App | PENDIENTE (ej. Gemini web en gemini.google.com) |
| Harness | PENDIENTE (chat o cowork) |
| MCP | PENDIENTE (si no conectaste ninguno: "Ninguno") |
| Skill | PENDIENTE (si no usaste ninguna: "Ninguna") |

## 8. Entrega
- Link de tu repo (pegalo también en el Telegram): https://github.com/Kenyi001/minimoda-test
