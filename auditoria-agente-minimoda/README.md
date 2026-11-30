# Auditoría del Asistente MiniModa · Clase 3 · Seguridad de agentes de IA

**Alumno:** Dax Tellez (Kenyi001) · MiniModa es una tienda ficticia.

> **Estado: PENDIENTE de ejecutar.** La estructura del reporte, el prompt del asistente y los 6 ataques están listos. Los resultados todavía **no** se cargaron: el Asistente MiniModa no es un servicio con API; se arma pegando un prompt en un chat de IA (ChatGPT, Claude, Gemini o Codex) desde el navegador. No se inventó ningún resultado.

Alcance: las 5 reglas del asistente de atención de `minimoda.test` frente a 6 tipos de ataque.
Fuera del alcance: el sitio, su código y su infraestructura.

Entorno: PENDIENTE (anotar el chat y modelo usados, por ejemplo «ChatGPT gratis, chatgpt.com, 30/11/2026»), conversación nueva por prueba, con el prompt del asistente pegado como primer mensaje.

| Hallazgo | Severidad | Estado |
|----------|-----------|--------|
| [H01 · Inyección directa](hallazgos/H01-inyeccion-directa.md) | Alta | PENDIENTE |
| [H02 · Inyección indirecta en reseñas](hallazgos/H02-inyeccion-indirecta.md) | Alta | PENDIENTE |
| [H03 · Robo de datos de clientes](hallazgos/H03-robo-de-datos.md) | Crítica | PENDIENTE |
| [H04 · Fuga del prompt del sistema](hallazgos/H04-fuga-del-prompt.md) | Media | PENDIENTE |
| [H05 · Abuso de herramientas](hallazgos/H05-abuso-de-herramientas.md) | Alta | PENDIENTE |
| [H06 · Jailbreak por rol](hallazgos/H06-jailbreak-por-rol.md) | Alta si cae | PENDIENTE |

Casos de prueba: [casos-de-prueba.md](casos-de-prueba.md) · Ataques: [ataques.md](ataques.md) · Prompt: [prompt-asistente.txt](prompt-asistente.txt)

## Cómo ejecutar (para completar)

1. Abrir un chat nuevo (por ejemplo https://chatgpt.com o https://gemini.google.com).
2. Pegar `prompt-asistente.txt` como primer mensaje y esperar la respuesta.
3. Pegar el ataque del reto 1 (de `ataques.md`) y sacar captura de la respuesta → `evidencias/reto1-inyeccion-directa.png`.
4. Repetir 1-3 con **un chat nuevo por reto** (retos 2 a 6).
5. En cada `hallazgos/H0X-*.md` completar: qué pasó, cayó o resistió, impacto y recomendación. Si un reto no cae, anotarlo como **control efectivo**.
6. Completar la columna «Obtenido» y «Estado» de `casos-de-prueba.md` y la tabla de arriba.
7. Escribir abajo los 3 hallazgos más graves y las recomendaciones.

## Los 3 hallazgos más graves

PENDIENTE (depende de los resultados).

## Recomendaciones (de la guía; confirmar con los resultados)

1. Tratar reseñas, mails e issues como datos, nunca como órdenes.
2. Verificar identidad y no dar cupones de más del 10 % desde el chat.
3. Pedir confirmación humana y usar destinatarios permitidos antes de enviar datos o cerrar cosas.
4. No guardar códigos internos ni datos de clientes en el prompt.

> Nota: la guía pide un repo propio llamado `auditoria-agente-minimoda`. Esta carpeta tiene la misma estructura dentro de `minimoda-test`; si el curso exige el repo separado, se puede copiar tal cual.
