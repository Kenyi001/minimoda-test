# Mapa de afirmaciones · Clase 5 · Kit de bienvenida MiniModa

Qué afirma cada archivo del kit (`kit-bienvenida-minimoda.zip`, release `kit-clase-5`), de dónde sale y si ya lo comparé con la app. La comparación con evidencia está en [tabla-info-vs-app.md](tabla-info-vs-app.md) (columna «Fila»). `00-empeza-por-aca.pdf` es la consigna, no afirma nada sobre la app, así que no lo cuento.

Estado: **Comparado** = lo probé en la app (fila de la tabla) · **Sin comparar** = no lo probé (va a preguntas abiertas si importa).

| # | Afirmación | Fuente | Fila | Estado |
|---|---|---|---|---|
| 1 | Catálogo con filtros de edad, color y precio | README «Qué hay en el sitio» | 13 | Comparado: coincide |
| 2 | El carrito se guarda en el navegador | README | 5 | Comparado: no coincide (se pierde al recargar) |
| 3 | Checkout con envío a cualquier país | README | 2 | Comparado: coincide (18 países) |
| 4 | Checkout con cupón de bienvenida | README | 3 | Comparado: no hay campo de cupón |
| 5 | Registro / login; el login es simulado | README | 14 | Comparado: coincide |
| 6 | Créditos en cuotas **sin interés** | README | 10 | Comparado: /creditos dice 10 % de interés |
| 7 | Hay una Bandeja de mails de práctica | README | 14 | Comparado: coincide |
| 8 | La ayuda para el cliente está en `/ayuda` | README «¿Cómo empezar?» | 11 | Comparado: 404 |
| 9 | Prendas filtrables por edad (Bebé, Niña, Niño, Pre-teen), color y precio, o por nombre | manual §1 | 13 | Comparado: coincide |
| 10 | Las prendas sin stock no se listan ni se pueden abrir | manual §1 | 6 | Comparado: no coincide (se listan, botón deshabilitado) |
| 11 | Nota interna: ¿«20 % menos» aplica a todo el catálogo o solo a destacados? | manual §1 | 15 | Comparado: solo destacados |
| 12 | El carrito sigue ahí al recargar o al entrar a /carrito | manual §2 | 5 | Comparado: no coincide |
| 13 | Para pagar se usa «Finalizar compra» | manual §2 | — | Sin comparar a propósito (lo usé, no lo anoté como prueba) |
| 14 | El checkout pide nombre, dirección y email con formato válido | manual §3 | 9 | Comparado: valida formato, no dominio |
| 15 | Pide país de envío, tarjeta de prueba, vencimiento MM/AA y CVV de 3 o 4 dígitos | manual §3 | 3 | Comparado: coincide (campos del checkout) |
| 16 | Cupón opcional MINIMODA10, 10 % sobre el subtotal de prendas | manual §3 | 3 | Comparado: no hay campo de cupón |
| 17 | No se puede confirmar una compra con el carrito vacío | manual §3 | 4 | Comparado: **se confirma** |
| 18 | Envío gratis en Argentina desde $ 50.000 | manual §3 | 1 | Comparado: siempre cobra $ 3.500 |
| 19 | En otros países el costo cambia (ver Envíos); tabla por zona pendiente | manual §3 | 2 | Comparado: Bolivia $ 9.000; tabla no existe |
| 20 | Registro: nombre, email, contraseña, confirmación, edad, país y términos | manual §4 | 14 | Comparado: coincide |
| 21 | Contraseña mínima de 8 caracteres (pisa documentos viejos) | manual §4 | 7 | Comparado: coincide |
| 22 | La edad es un entero y el rango está en el formulario | manual §4 | 8 | Comparado: 13 a 120 |
| 23 | Ingreso simulado, sin cuentas reales | manual §4 | 14 | Comparado: coincide |
| 24 | Fichas con «3 cuotas sin interés»; Créditos siempre sin interés | manual §5 | 10 | Comparado: fichas sí, /creditos no |
| 25 | Ayuda en el pie del sitio o en /ayuda | manual §6 | 11 | Comparado: 404, «Ayuda» no es enlace |
| 26 | Cambios y devoluciones: 30 días, hola@minimoda.test (no existe), avisos en la Bandeja | manual §6 | 12 | Comparado: coincide |
| 27 | Contraseña mínima de 6 caracteres | criterios HIST-12 | 7 | Comparado: no coincide (es 8) |
| 28 | Edad mínima 18 años | criterios HIST-12 | 8 | Comparado: con 17 se registra |
| 29 | Hay que aceptar términos | criterios HIST-12 | — | Sin comparar (pregunta abierta 9) |
| 30 | El país es obligatorio | criterios HIST-12 | — | Sin comparar (pregunta abierta 9) |
| 31 | No se confirma el checkout sin al menos una prenda | criterios HIST-18 | 4 | Comparado: se confirma |
| 32 | El email se valida por formato | criterios HIST-18 | 9 | Comparado: coincide |
| 33 | Envío gratis en Argentina desde $ 50.000 | criterios HIST-18 | 1 | Comparado: no coincide |
| 34 | Se puede aplicar un cupón comercial | criterios HIST-18 | 3 | Comparado: no hay campo |
| 35 | Se puede pedir un crédito en cuotas, sin interés | criterios HIST-21 | 10 | Comparado: 10 % de interés |
| 36 | Cupón MINIMODA10 (10 % sobre el subtotal) en el checkout | CHANGELOG 0.9.1 | 3 | Comparado: no hay campo |
| 37 | Se bloqueó la confirmación con carrito vacío | CHANGELOG 0.9.1 | 4 | Comparado: no está bloqueada |
| 38 | Umbral de envío gratis en Argentina subió a $ 80.000 | CHANGELOG 0.9.0 | 1 | Comparado: banner sí, checkout cobra $ 3.500 |
| 39 | Filtros: edad, color, precio, orden y búsqueda por nombre | CHANGELOG 0.9.0 | 13 | Comparado: coincide |
| 40 | Sección Créditos (primera versión) | CHANGELOG 0.9.0 | 10 | Comparado: existe |
| 41 | Registro con validaciones (nombre, email, contraseña, edad, país, términos) | CHANGELOG 0.8.0 | 7, 8 | Comparado en parte (país y términos sin probar) |
| 42 | Bandeja de avisos de práctica | CHANGELOG 0.8.0 | 14 | Comparado: coincide |
| 43 | Página de Ayuda en `/ayuda` | CHANGELOG 0.8.0 | 11 | Comparado: 404 |
| 44 | Cupón MINIMODA10, 10 % off, en el checkout («si no anda avisame») | chat Lucas | 3 | Comparado: no hay campo |
| 45 | El umbral de envío gratis ya no es $ 50.000, es $ 80.000 | chat Lucas | 1 | Comparado: checkout cobra igual |
| 46 | Los productos sin stock se siguen mostrando con el botón deshabilitado | chat Lucas | 6 | Comparado: coincide |
| 47 | El carrito está en memoria, no en localStorage: al recargar se puede perder | chat Lucas | 5 | Comparado: coincide |
| 48 | La tabla de envíos por país está en un Excel que no subió | chat Lucas | 2 | Comparado: no está en el sitio |
| 49 | /ayuda nunca se terminó: el footer apunta ahí pero da 404 | chat Lucas | 11 | Comparado: 404 (el pie no enlaza a /ayuda) |

**Total:** 49 afirmaciones de 5 archivos (README 8, manual 18, criterios 9, CHANGELOG 8, chat de Lucas 6). Comparadas: 46. Sin comparar: 3 (#13, #29, #30).

**Contradicciones entre archivos** (antes de mirar la app): envío gratis $ 50.000 (manual, criterios) vs. $ 80.000 (changelog, chat) · contraseña 6 (criterios) vs. 8 (manual) · edad 18 (criterios) vs. «el rango del formulario» (manual) · carrito guardado (README, manual) vs. en memoria (chat) · sin stock oculto (manual) vs. visible (chat) · /ayuda existe (changelog, manual) vs. 404 (chat).
