# Clase 8 · Investigar bugs con SQL en MiniModa

**Alumno:** Dax Tellez (Kenyi001) · **Fecha:** lunes 30/11/2026 (hora de Bolivia, UTC-4)

**Entorno:** base de práctica MiniModa v1 (`minimoda.sql` del kit de la clase 8; es la misma base que trae la [página de práctica](https://simonethg.github.io/minimoda-test/practicas/clase-08/kit/): el HTML del kit y el publicado son idénticos). Consultas corridas con SQLite 3.46.1 desde Python (`python3 correr_consultas.py`). Fechas en UTC; Argentina = UTC−3.

Archivos: `consultas.sql` (todas mis consultas, = «Copiar mis consultas») · `resultados.md` (salida completa de cada una) · `defecto-qase.md` (texto del defecto) · `evidencias/clase8-defecto.png` y `evidencias/clase8-defecto-2.png` (capturas de D-1 y D-2 en Qase).

> Nota honesta: el reto 1 pide pedirle la consulta a un agente con el prompt de la página. Acá las consultas las escribí y corrí yo directamente sobre la base (camino «Sin IA» de la guía).

## Reto 1 · Las 10 preguntas

| # | Pregunta | Respuesta (según la consulta) |
|---|---|---|
| 1 | Pedidos en total | **183** |
| 2 | Pedidos por estado | pagado 163 · cancelado 12 · pendiente 8 |
| 3 | Clientes por ciudad | La Plata 6 · Mar del Plata 6 · CABA 5 · Montevideo 5 · Neuquén 5 · Rosario 5 · Mendoza 3 · Salta 2 · Tucumán 2 · Córdoba 1 (40 en total) |
| 4 | 5 productos más caros | Campera Puffer Rosa $74.000 · Zapatillas Urbanas Blancas $62.000 · Vestido Lino Arena $45.000 · Mochila Urbana Negra $41.000 · Jean Mom Celeste $38.000 |
| 5 | Stock negativo | Solo **Campera Puffer Rosa** (id 7): stock_inicial 12, stock_actual **−3** |
| 6 | Pedidos por cupón | sin cupón 110 · MODA15 44 · CYBER20 19 · BIENVENIDA10 10 (usé `GROUP BY cupon` para no perder los NULL) |
| 7 | Total cobrado en pagados | **$9.607.845** en 163 pedidos pagados |
| 8 | Cliente que más gastó (pagados) | **Micaela Romero** (id 17): $629.900 en 7 pedidos |
| 9 | Producto más vendido en unidades (pagados) | **Jean Mom Celeste**: 32 unidades (siguen Camisa Oxford Azul y Medias Pack x3 con 30) |
| 10 | pago_ref repetido en pagados | **Sí: PAY-7F3K9Q** en los pedidos 1083 y 1084 (mismo cliente 14, app 2.4.0, con 3 segundos de diferencia). Viola la regla 4 |

## Reto 2 · Bug guiado: el descuento de MODA15

| Campo | Contenido |
|---|---|
| **Síntoma** | Finanzas avisa que en noviembre el cupón MODA15 descontó de más. |
| **Regla (oráculo)** | Regla 1: el descuento es un porcentaje del **subtotal**; el envío no tiene descuento. |
| **Hipótesis** | H1: en algunos pedidos el descuento se calculó sobre subtotal + envío. H2: el error depende del canal (app vs web). H3: depende de la versión. |
| **Consultas** | 2A (descuento ≠ 15 % del subtotal), 2B (agrupado por versión, canal y envío), 2C (¿coincide con 15 % de subtotal + envío?) — ver `consultas.sql` |
| **Resultado** | 2A: **16 de 44** pedidos MODA15 con descuento mal; la `diferencia` es **siempre 525** (= 15 % de $3.500 de envío). 2B: los 16 errores están todos en **versión 2.4.0 y con envío** (app 11/11, web 5/5); 0 errores en 2.3.1 y 0 en pedidos sin envío, en ambos canales. 2C: en los 16 el descuento es exactamente `ROUND((subtotal + envio) × 0,15)`. |
| **Conclusión** | Lo que prueba la consulta: desde la versión 2.4.0, cuando el pedido tiene envío, el descuento de MODA15 se calcula sobre subtotal + envío (se descuentan $525 de más por pedido; $8.400 en total). **H2 se cae** (pasa igual en app y web). **H1 y H3 quedan en pie juntas.** Suposición (no lo prueba la base): que el cambio esté en el cálculo del descuento introducido en 2.4.0. |
| **Si te sobra tiempo** | Con la misma regla, CYBER20 tiene 9 de 19 pedidos mal y BIENVENIDA10 3 de 10 (consulta 2D). La regla 3 (total = subtotal − descuento + envío) se cumple en los 183 pedidos (2E): el total es coherente con el descuento guardado, el error está en el descuento. |

## Reto 3 · Bug abierto: el stock de la Campera Puffer Rosa

| Campo | Contenido |
|---|---|
| **Síntoma** | La Campera Puffer Rosa figura con stock negativo. |
| **Regla** | Regla 5: no se vende más de lo que hay; stock_actual nunca es negativo. |
| **Hipótesis** | Se vendieron (pagaron) más unidades de las que había. |
| **Consulta** | 3 (ventas de la campera en orden) y 3B (acumulado de unidades **pagadas** contra `stock_inicial`) |
| **Resultado** | stock_inicial 12; 15 unidades pagadas en 11 pedidos (el 1056 está cancelado y no cuenta). El stock llega a 0 con el pedido **1114** (14/11 23:09:13 UTC). Después se pagan **1115, 1116 y 1117**, 1 unidad cada uno, el **14/11 a las 23:15:02, :03 y :05 UTC** (20:15 de Argentina): **3 pedidos en 3 segundos**, todos en versión **2.4.0**, con cupón **CYBER20**, de app (1115) y web (1116, 1117), de 3 clientes distintos. Resultado final 12 − 15 = −3, que coincide con stock_actual (3C). |
| **Conclusión** | Prueba: la tienda aceptó y cobró 3 unidades sin stock, en los pedidos 1115, 1116 y 1117. Lo que tienen en común: casi simultáneos, versión 2.4.0, durante el Cyber (CYBER20). Suposición: falta un control de stock al pagar o hay una condición de carrera cuando entran pedidos al mismo tiempo. |

## Reto 4 · Defecto para Qase

El texto está en [`defecto-qase.md`](defecto-qase.md). El 30/11/2026 lo cargué en Qase como **D-1** (Major, Open): https://app.qase.io/defect/MM/view/1. Captura: [`evidencias/clase8-defecto.png`](evidencias/clase8-defecto.png). El enlace es privado: hay que entrar con mi cuenta para verlo. El segundo defecto opcional, el stock negativo de la Campera Puffer Rosa, también lo cargué como **D-2** (Major, Open): https://app.qase.io/defect/MM/view/2. Captura: [`evidencias/clase8-defecto-2.png`](evidencias/clase8-defecto-2.png).

## Extra: CYBER20 y la hora de Argentina

CYBER20 vale del 13/11 al 15/11 inclusive en hora de Argentina (en la tabla `cupones`: hasta `2026-11-16 02:59:59` UTC). Consulta EXTRA: **4 pedidos hechos a tiempo** el 15/11 entre las 21:18 y las 23:37 de Argentina (1130, 1131, 1132, 1133; en UTC ya era 16/11) tienen **descuento 0** en vez del 20 %. Parece que la app cortó el cupón a medianoche UTC en vez de hora de Argentina (suposición). Además 1107, 1111 y 1118 (14/11) tienen el descuento calculado sobre subtotal + envío, igual que el bug de MODA15.

## Otros hallazgos que salieron de las preguntas (para reportar aparte)

- Regla 4: el pago PAY-7F3K9Q está en dos pedidos pagados (1083 y 1084).
- Los clientes 9 y 27 no tienen email (es el ejemplo del modelo de la guía).
