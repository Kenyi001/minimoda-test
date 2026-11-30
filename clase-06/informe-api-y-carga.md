# Clase 6 · Informe de pruebas de API y de carga

**API:** MiniModa API 1.0.0 · modo con-defectos · http://localhost:4000
**Herramientas:** Bruno CLI (`@usebruno/cli` 4.4.0) · k6 v1.4.2 · IA usada: Grok Bot (asistente de IA; armó casos, aserciones y script a partir del contrato; las corridas son reales y cada número sale de los archivos de `resultados/`)
**Fecha de las corridas:** 30/11/2026 (hora de Bolivia, UTC-4) · Node 24 · Linux

> La API se levantó desde el repo de referencia (`api/` de Simonethg/minimoda-test) con `MODO=con-defectos node server.js`, en la misma máquina. No se abrió `server.js`: el esperado sale de `http://localhost:4000/openapi.json`. Nunca se usó la instancia en línea.

## 1. Casos
| id | tipo | solicitud | esperado (contrato) | cita del contrato | obtenido | ¿pasa? |
|---|---|---|---|---|---|---|
| C1 | negativo | `GET /productos/999` | 404 con esquema `Error` | `paths./productos/{id}.get.responses.404` | 200 `{"producto":null}` | ✗ |
| C2 | negativo | `POST /carritos/{id}/items` `{"productoId":3,"cantidad":0}` | 400 con esquema `Error` | `components.schemas.NuevoItem.properties.cantidad.minimum=1` + `paths./carritos/{carritoId}/items.post.responses.400` | 201 y el item queda con `cantidad: 0` | ✗ |
| C3 | valor límite | `GET /productos?max=5600` (precio exacto del producto 3) | 200; todos con `precio <= 5600` e **incluye** el id 3 («inclusive») | `paths./productos.get.parameters[max].description` | 200 con `"productos": []` (`max=5601` sí devuelve el id 3) | ✗ |
| C4 | secuencia | `POST /carritos` → `POST /carritos/{id}/items` `{"productoId":3,"cantidad":1}` → `GET /carritos/{id}` | 201 / 201 / 200; el item aparece con `cantidad 1`; `precioUnitario` y `subtotal` son `number` | `paths./carritos.post.responses.201`, `paths./carritos/{carritoId}/items.post.responses.201`, `paths./carritos/{carritoId}.get.responses.200`, `components.schemas.ItemCarrito` | 201 / 201 / 200 y el item está, pero `precioUnitario` llega como string `"5600"` | ✗ (parcial: 3 de 4 aserciones OK) |
| C5 | idempotencia | `POST /pedidos` ×2 con `Idempotency-Key: clase6-001` y el mismo cuerpo | 201 las dos veces, mismo `id`, la 2.ª con `Idempotent-Replayed: true` | `paths./pedidos.post.description` + `responses.201.headers.Idempotent-Replayed` | 201 / 201, mismo id, `Idempotent-Replayed: true` | ✓ |
| C6 | formato de error | `POST /pedidos` con `"email":"esto-no-es-un-email"` (carrito con 1 producto) | 400 con `codigo` (string), `mensaje` (string), `detalles` (lista de string) | `paths./pedidos.post.responses.400` + `components.schemas.Error` | **500** `{"mensaje":"Error interno."}` | ✗ |
| C7 | búsqueda (para k6) | `GET /productos/buscar?q=remera` | 200 y `productos` es lista | `paths./productos/buscar.get.responses.200` + `components.schemas.ResultadoBusqueda` | 200, lista | ✓ |

Los datos de compra son ficticios: `ana.prueba@example.com` y la tarjeta de prueba `4111111111111111`.

## 2. Resultados de la colección
Comando: `cd clase-06/coleccion && bru run --env local` (entorno `local`: `baseUrl = http://localhost:4000`) · Resultado: **12 de 21 aserciones pasaron** (11 solicitudes: 6 OK, 5 con fallas; exit code 1, esperable porque la API tiene diferencias con su contrato) · Salida: `resultados/coleccion.txt`

La primera solicitud (`00 Reset datos locales`) hace `POST /reset` en la API local para que cada corrida arranque con los mismos datos.

## 3. Issues
- #5 · POST /pedidos con email inválido devuelve 500 sin el esquema Error (contrato: 400) · etiqueta `api`
- #6 · POST /carritos/{id}/items acepta cantidad 0 y responde 201 (contrato: 400, minimum 1) · etiqueta `api`
- #7 · GET /productos/buscar: p95 = 402 ms con 20 VU, supera el umbral de 300 ms del contrato · etiqueta `performance`

Otras diferencias encontradas que **no** abrí como issue aparte (la guía pide 2), pero quedan registradas: C1 (`GET /productos/999` → 200 con `producto: null` en vez de 404), C3 (`max` no es inclusivo) y C4 (`precioUnitario` como string, mencionado dentro del #6).

## 4. Preguntas para el equipo
- `POST /pedidos` con la misma `Idempotency-Key` y **otro** cuerpo responde 422 según el contrato, pero no dice **cuánto tiempo** se guarda la clave. ¿Vence?
- El contrato no define qué pasa si `max` viene con decimales o si `edad` no coincide con ninguna categoría (¿lista vacía o 400?).
- `GET /productos/buscar`: ¿la búsqueda distingue acentos y mayúsculas? (`q=remera` encuentra «Remera…», pero el contrato no lo aclara).
- ¿Qué se espera cuando la API falla de verdad (5xx)? No hay ningún 5xx documentado ni un esquema para ese caso.

## 5. Carga y conclusión
**Perfil:**

| Campo | Valor |
|---|---|
| Endpoint | `GET /productos/buscar` (parámetro `q=remera`) |
| Rampa | de 0 a N usuarios en 10 s |
| Sostenido | 30 s |
| Bajada | 5 s |
| Pausa entre acciones | 1 s |
| Usuarios | 1, 5 y 20 VU |
| Objetivo | `p(95) < 300 ms` y menos de 1 % de errores |
| Entorno | k6 y la API en la misma compu, `http://localhost:4000` |

Antes de cargar, la colección confirmó que la búsqueda responde 200 (C7).

| corrida | p90 | p95 | tasa de error | solicitudes por segundo | umbrales |
|---|---|---|---|---|---|
| 1 VU | 48,25 ms | 49,33 ms | 0,00 % (0 de 44) | 0,96 | ✓ ambos |
| 5 VU (línea base) | 48,28 ms | 49,97 ms | 0,00 % (0 de 186) | 4,06 | ✓ ambos |
| 20 VU | 396,35 ms | 402,35 ms | 0,00 % (0 de 580) | 12,70 | ✗ `p(95)<300` · ✓ `rate<0.01` (exit 99) |

Fuente de cada número: líneas `http_req_duration` (p90/p95), `http_req_failed` y `http_reqs` de `k6/resultados/resumen-1-vu.txt`, `resumen-5-vu.txt` y `resumen-20-vu.txt`. Reporte HTML: `k6/resultados/reporte-20-vu.html`.

**Conclusión:** con 5 VU (línea base) el p95 fue 49,97 ms; con 20 VU fue 402,35 ms, por encima del umbral de 300 ms que el propio contrato fija para 20 usuarios (issue #7). La tasa de error fue 0 % en las tres corridas y todos los checks pasaron (1160 de 1160 con 20 VU). El salto no es gradual: entre 1 y 5 VU el p95 casi no cambia (49 → 50 ms), y con 20 VU la mediana sube de ~39 ms a 350,84 ms, así que el tiempo crece con la concurrencia y no con el volumen de cada respuesta.

**Hipótesis para seguir:**
1. La búsqueda procesa las solicitudes de a una (cola) o hace trabajo síncrono costoso, y con 20 en paralelo se acumula espera. Prueba: correr 10 y 15 VU y ver si el p95 crece en escalón o en forma lineal con los VU.
2. El modo `con-defectos` agrega una demora o degradación a propósito bajo concurrencia. Prueba: repetir las tres corridas con `MODO=estable` y comparar.

**Límites:** k6 y la API corrieron en la **misma máquina**, compartiendo CPU y memoria, así que los números sirven para comparar entre corridas, no para predecir producción. Fue una sola corrida por perfil (sin repeticiones), 45 s cada una, contra datos en memoria con 12 productos; no dice nada sobre red real, base de datos, ni más de 20 usuarios.

## Qué queda pendiente / notas de honestidad
- **Qase (opcional):** no se cargaron casos en Qase porque requiere la cuenta de Dax.
- Los prompts 1–5 de la guía los "ejecutó" el asistente de IA directamente sobre el contrato y los resúmenes; cada aserción y cada número se revisó contra `openapi.json` y contra los archivos de salida.
- La guía tiene una sección «Para la IA que acompaña…»: se respetaron sus reglas (todo contra localhost, no abrir `server.js`).
