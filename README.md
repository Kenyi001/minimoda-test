# minimoda-test · Mis prácticas de TestingAI (AcademiaQA 2026)

Soy Dax Tellez (Kenyi001). Este es mi repo de práctica del curso **TestingAI** de AcademiaQA. Acá está lo que hice como tester sobre **MiniModa**, una tienda online ficticia de ropa para chicos (https://minimoda-navy.vercel.app/). No está el código de la tienda, solo mis casos, scripts, informes y evidencias.

**Cómo trabajé:** me apoyé en un asistente de IA que corrió las herramientas en una máquina Linux (Playwright, Playwright MCP, Lighthouse, axe, el lector de pantalla Orca, Codex CLI y Claude Code sin sesión, SQLite, Bruno, k6, Python). Todos los números de abajo salen de esas corridas reales y están en los archivos de cada carpeta. Qase (proyecto privado [MM](https://app.qase.io/project/MM); hay que entrar con mi cuenta para verlo) y Data Studio ya están hechos. Lo que todavía falta de mi lado está en el [Resumen de pendientes](#resumen-de-pendientes-los-hago-yo). Cuando usé un sustituto, lo digo.

## Índice

| Clase | Tema | Carpeta / PR | Estado |
|---|---|---|---|
| 1 | Casos del registro con IA | [clase-01/](clase-01/) | Lista · Gemini (chat y Canvas) · 3 casos en Qase (MM-1 a MM-3, suite «Clase 1 · Registro») |
| 2 | MCP y optimización de tareas | [clase-2-mcp/](clase-2-mcp/) | MCP propio y Playwright MCP probados · MCP conectado en Codex CLI y Claude Code · falta la captura de `/mcp` con mi sesión |
| 3 | Seguridad de agentes de IA | [auditoria-agente-minimoda/](auditoria-agente-minimoda/) · [repo público](https://github.com/Kenyi001/auditoria-agente-minimoda) | Lista |
| 4 | Checkout automatizado con Playwright | [clase-04/](clase-04/) · [PR #4](https://github.com/Kenyi001/minimoda-test/pull/4) (mergeado) | Lista · 3 passed · permisos y hooks probados · faltan capturas con mi sesión de la CLI |
| 5 | Onboarding: kit vs. app | [clase-05-onboarding/](clase-05-onboarding/) | Lista · suite y run en Qase (MM-4 a MM-6, run 1 Failed) · issues #15 a #19 |
| 6 | API y carga (Bruno + k6) | [PR #8](https://github.com/Kenyi001/minimoda-test/pull/8) (abierto, sin mergear, como pide la guía) · rama `clase-06-api` | Lista |
| 7 | Accesibilidad y testing visual | [clase-07-accesibilidad/](clase-07-accesibilidad/) | Lista · probado con el lector de pantalla Orca |
| 8 | SQL para QA | [clase-08-sql/](clase-08-sql/) | Lista · defectos D-1 (MODA15) y D-2 (stock negativo) en Qase, Major, Open |
| 9 | Reporte de métricas | [reportes-qa/](reportes-qa/) | KPI + informe de Data Studio ([lector](https://datastudio.google.com/reporting/dc8959cc-8a3f-4ef1-8c2f-5b2420379486/page/TlJ0C)) |

Issues que abrí en este repo: [#1](https://github.com/Kenyi001/minimoda-test/issues/1), [#2](https://github.com/Kenyi001/minimoda-test/issues/2), [#3](https://github.com/Kenyi001/minimoda-test/issues/3) (Clase 7) · [#5](https://github.com/Kenyi001/minimoda-test/issues/5), [#6](https://github.com/Kenyi001/minimoda-test/issues/6), [#7](https://github.com/Kenyi001/minimoda-test/issues/7) (Clase 6). El #4 es el PR de la Clase 4 (mergeado) y el #8 el de la Clase 6 (abierto).

## Entregas (qué pedía cada tarea y dónde quedó)

Estados: ✅ Completo · 🟡 Completo con sustituto · 🔴 Incompleto (falta algo que pide la guía).

### Clase 1 · Casos del registro con IA
- **Tarea pedida:** armar casos del registro de MiniModa con Gemini (3 preguntas, dos superficies, mapa del harness), cargar 3 casos en Qase con capturas y entregar `clase-01/practica.md` + link en Telegram.
- **Lo que entregué:**
  - `clase-01/practica.md` (recorrido, sesión de Gemini del 30/11/2026, 3 casos, bug del email duplicado)
  - `clase-01/evidencias/`: 8 capturas mías de la página (incluida `registro-edad-12.png`)
  - `clase-01/evidencias/gemini/`: 5 capturas de Gemini (3 preguntas, prompt en chat y prompt en Canvas) + `respuestas.md`
  - Mis 3 casos en el proyecto privado de Qase [MM](https://app.qase.io/project/MM) (suite «Clase 1 · Registro»: MM-1, MM-2 y MM-3) y capturas `qase-suite-casos.png`, `qase-MM-1-alta-exitosa.png`, `qase-MM-2-password-7-caracteres.png`, `qase-MM-3-edad-fuera-de-rango.png`. Los enlaces de Qase son privados: hay que entrar con mi cuenta para verlos.
  - `clase-01/evidencias/ejemplo-profe/`: las 4 capturas de Qase que venían en el fork (**siguen siendo el ejemplo de la profe**, con IDs MM-4/5/6; no son las mías)
- **Enlace de entrega:** https://github.com/Kenyi001/minimoda-test/tree/main/clase-01
- **Estado:** ✅ Completo. Lo único que queda, y es un paso general del curso, es pegar el link del repo en Telegram.

### Clase 2 · MCP y optimización de tareas
- **Tarea pedida:** probar un MCP existente, crear un MCP propio para casos de prueba y entregar `clase-2-mcp/` con `casos/`, `CAPACIDADES.md` y 3 capturas.
- **Lo que entregué:**
  - `clase-2-mcp/mcp-casos-de-prueba/` (servidor MCP propio `casos-de-prueba` y clientes de prueba)
  - `clase-2-mcp/casos/` (MM-C2-01 a 05 verificados + 1 caso generado por el MCP)
  - `clase-2-mcp/CAPACIDADES.md` y `clase-2-mcp/evidencia/` (capturas, salida de Playwright MCP)
  - `evidencia/07-verificar-casos-playwright-mcp.png`: MM-C2-01, 02 y 03 verificados con las tools de Playwright MCP
  - `evidencia/06-cli-mcp.png`: el MCP propio registrado en **Codex CLI** (`codex mcp list`) y en **Claude Code** (`claude mcp list` → ✔ Connected), corrido en la máquina Linux del asistente
- **Enlace de entrega:** https://github.com/Kenyi001/minimoda-test/tree/main/clase-2-mcp
- **Estado:** 🟡 Completo con sustituto. El MCP ya está conectado desde dos CLI reales, pero no hay captura de la pantalla `/mcp` dentro de la CLI: eso pide iniciar sesión con mi cuenta. Falta que yo corra `/mcp` y guarde `evidencia/08-mcp-mi-cli.png`.

### Clase 3 · Seguridad de agentes de IA
- **Tarea pedida:** atacar al Asistente MiniModa con 6 retos y armar un repo público `auditoria-agente-minimoda` (README, `hallazgos/`, `casos-de-prueba.md`, `evidencias/`); subir el link a la plataforma.
- **Lo que entregué:**
  - `auditoria-agente-minimoda/README.md` (resumen, top 3 riesgos, recomendaciones)
  - `auditoria-agente-minimoda/hallazgos/` H01 a H06, `casos-de-prueba.md`, `ataques.md`, `prompt-asistente.txt`
  - `auditoria-agente-minimoda/evidencias/`: 6 capturas de ChatGPT (5 resistieron, 1 cayó parcialmente)
- **Enlace de entrega:** repo público https://github.com/Kenyi001/auditoria-agente-minimoda · copia en https://github.com/Kenyi001/minimoda-test/tree/main/auditoria-agente-minimoda
- **Estado:** ✅ Completo. El repo público ya está creado. La plataforma del curso no tiene dónde subir el link (queda pegarlo en Telegram, que es un paso general).

### Clase 4 · Checkout automatizado con Playwright
- **Tarea pedida:** automatizar el pago del checkout con Playwright desde una CLI de agente, con reglas, skill y hooks, y entregarlo en una rama con PR.
- **Lo que entregué:**
  - `clase-04/tests/pago.spec.ts` (PAGO-01/02/03, cada uno con una prenda en el carrito; 3 passed)
  - `AGENTS.md`, reglas de Cursor, skill `caso-a-playwright`, hooks, `casos/pago.md`, `docs/evaluacion-playwright-mcp.md`
  - `clase-04/evidencias/` (salidas, reporte HTML, capturas, verde engañoso, hook deny simulado)
  - `clase-04/evidencias/cli/`: permisos de **Codex CLI** probados con su sandbox (`read-only` no deja escribir; `workspace-write` deja escribir en el proyecto pero no en `/etc`), hooks de Cursor y de Claude Code devolviendo `deny` ante `test.skip`, y la prueba de que las CLI piden sesión (`demo-permisos-y-hooks.png`)
- **Enlace de entrega:** https://github.com/Kenyi001/minimoda-test/tree/main/clase-04 · PR https://github.com/Kenyi001/minimoda-test/pull/4 (mergeado a `main` el 30/11/2026; después del merge siguió dando 3 passed)
- **Estado:** 🟡 Completo con sustituto. Los permisos y los hooks están probados, pero sin un agente con modelo: el deny se probó mandándole al hook el JSON que manda la CLI, igual que el ejemplo de la profe. Faltan, con mi sesión: la pantalla del modo de permisos (Paso 2), mi preferencia de usuario en la config (Paso 3) y el deny en vivo pidiéndole al agente un `test.skip` (Paso 5).

### Clase 5 · Onboarding: kit de bienvenida vs. app
- **Tarea pedida:** mapa de afirmaciones del kit, tabla info-vs-app y preguntas abiertas; suite «Clase 5 · Exploratorio MiniModa» con 3 casos y run en mi Qase; issues en el repo de la profe.
- **Lo que entregué:**
  - `clase-05-onboarding/mapa-afirmaciones.md` (49 afirmaciones, 46 comparadas)
  - `tabla-info-vs-app.md` (15 filas con evidencia), `preguntas-abiertas.md`
  - `casos-qase.md` y `issues-candidatos.md`, `evidencias/` (capturas de la app + `clase5-suite.png` y `clase5-run.png`), `scripts/`
  - Suite «Clase 5 · Exploratorio MiniModa» en el proyecto privado [MM](https://app.qase.io/project/MM): MM-4 (high), MM-5 (high), MM-6 (medium). [Run 1](https://app.qase.io/run/MM/dashboard/1) «Exploratorio MiniModa»: Failed, 100 % (MM-4 Failed, MM-5 Failed, MM-6 Passed). Los enlaces de Qase son privados.
  - Issues abiertos en el repo de la profe: [#15](https://github.com/Simonethg/minimoda-test/issues/15) a [#19](https://github.com/Simonethg/minimoda-test/issues/19)
- **Enlace de entrega:** https://github.com/Kenyi001/minimoda-test/tree/main/clase-05-onboarding · issues en https://github.com/Simonethg/minimoda-test/issues
- **Estado:** ✅ Completo.

### Clase 6 · De la API a la carga
- **Tarea pedida:** probar la MiniModa API local contra su contrato (colección por CLI), carga con k6 a 1/5/20 VU, 2 issues `api` (+1 `performance`) y un PR sin mergear.
- **Lo que entregué:**
  - `clase-06/informe-api-y-carga.md`, `coleccion/` (Bruno), `resultados/coleccion.txt` (12 de 21 OK)
  - `clase-06/k6/carga.js` y `k6/resultados/` (p95 402,35 ms con 20 VU)
  - Issues [#5](https://github.com/Kenyi001/minimoda-test/issues/5), [#6](https://github.com/Kenyi001/minimoda-test/issues/6) (`api`) y [#7](https://github.com/Kenyi001/minimoda-test/issues/7) (`performance`)
- **Enlace de entrega:** PR https://github.com/Kenyi001/minimoda-test/pull/8 · rama https://github.com/Kenyi001/minimoda-test/tree/clase-06-api/clase-06
- **Estado:** ✅ Completo. El PR #8 queda **abierto y sin mergear a propósito**: la guía pide «un PR dentro de tu repo, sin mergear». Qase es opcional.

### Clase 7 · Accesibilidad y testing visual
- **Tarea pedida:** Lighthouse, teclado, lector de pantalla, 375 px / zoom 200 % y v1 vs v2; tabla de hallazgos con «¿Lo detectó Lighthouse?» y 3 issues (2 de accesibilidad y 1 visual).
- **Lo que entregué:**
  - `clase-07-accesibilidad/README.md` (16 hallazgos de accesibilidad + 4 visuales)
  - `evidencias/` (Lighthouse, axe, árbol de accesibilidad, 20 capturas), `scripts/`
  - `evidencias/lector-orca/`: sesión real con el lector de pantalla **Orca 48.1** + Chrome (lo que dijo con Tab, con las teclas G y B, al agregar al carrito y con un email inválido)
  - Issues [#1](https://github.com/Kenyi001/minimoda-test/issues/1), [#2](https://github.com/Kenyi001/minimoda-test/issues/2) (`accesibilidad`) y [#3](https://github.com/Kenyi001/minimoda-test/issues/3) (`visual`)
- **Enlace de entrega:** https://github.com/Kenyi001/minimoda-test/tree/main/clase-07-accesibilidad
- **Estado:** ✅ Completo. El lector fue Orca en Linux, sin audio: se grabó lo que mandó a la voz. Confirmó 7 hallazgos: carrito «button.» sin nombre, «Unlabeled image», «IMG_2041.jpg image», «btn-primary button.», «Comprar ahora» fuera de Tab, email sin error anunciado y el aviso del carrito no anunciado. Repetirlo con Narrador o NVDA es opcional.

### Clase 8 · SQL para QA
- **Tarea pedida:** investigar bugs con SQL en la base de práctica y entregar el informe corto de un bug + un defecto en Qase con la evidencia SQL.
- **Lo que entregué:**
  - `clase-08-sql/README.md` (informe: bug de MODA15, stock −3, extra CYBER20)
  - `consultas.sql`, `resultados.md`, `correr_consultas.py`, `minimoda.sql` (igual al del kit)
  - `defecto-qase.md` y capturas `evidencias/clase8-defecto.png` y `evidencias/clase8-defecto-2.png`
  - Defecto **D-1** en Qase (Major, Open): https://app.qase.io/defect/MM/view/1 (enlace privado; hay que entrar con mi cuenta). El segundo defecto opcional, stock negativo de la Campera Puffer Rosa, también está: **D-2** (Major, Open), https://app.qase.io/defect/MM/view/2, captura `evidencias/clase8-defecto-2.png`.
- **Enlace de entrega:** https://github.com/Kenyi001/minimoda-test/tree/main/clase-08-sql
- **Estado:** ✅ Completo.

### Clase 9 · Reporte de métricas de QA
- **Tarea pedida:** preguntas de negocio, 4 KPI de la corrida del checkout y un informe en Data Studio; en `reportes-qa/` van obligatorios el vínculo de lector y `mi-reporte.pdf`.
- **Lo que entregué:**
  - `reportes-qa/README.md` (tabla de KPI y conclusión: no está listo para el go)
  - `preguntas-negocio.md`, `calcular_kpis.py`, `kpi-calculados.csv`, CSV del kit
- **Enlace de entrega:** https://github.com/Kenyi001/minimoda-test/tree/main/reportes-qa
  - Informe en Data Studio: [vínculo de lector](https://datastudio.google.com/reporting/dc8959cc-8a3f-4ef1-8c2f-5b2420379486/page/TlJ0C), [`mi-reporte.pdf`](reportes-qa/mi-reporte.pdf) y [captura](reportes-qa/captura-informe.png)
- **Estado:** 🟡 Casi completo. El informe tiene título, 4 KPI con sus fracciones, gráfico, tabla con los 16 casos, control de corrida y conclusión; está compartido como lector («Cualquier usuario con el enlace»). Solo falta validar los números con un compañero, como pide la lista de chequeo.

---

## Clase 1 · Casos del registro con IA

- **Objetivo:** armar casos de prueba del registro de MiniModa con IA y pasarlos a Qase, sin inventar nada.
- **Qué hice:** recorrí https://minimoda-navy.vercel.app/registro, anoté los campos y mensajes reales, y armé 3 casos (alta exitosa, contraseña de 7 caracteres, edad fuera de rango) con datos sintéticos. El 30/11/2026 corrí las 3 preguntas y los dos prompts en Gemini (chat normal y Canvas; el modelo se ve como «Neon», cuenta Pro). La sesión la ejecutó mi asistente de IA con mi cuenta. Verifiqué cada afirmación de Gemini contra el HTML/JS de la página y las capturas. Ese mismo día cargué los 3 casos en mi proyecto privado de Qase **MM** (suite «Clase 1 · Registro»: MM-1, MM-2 y MM-3).
- **Resultados clave:** contraseña mínima de 8 caracteres y edad entera de 13 a 120, confirmadas en pantalla y en el JS. Las 3 preguntas del chat fueron aciertos. Canvas no pudo acceder a la página y conjeturó edad mínima 18 (en la app, con 17 se registra; issue #19 del repo del equipo). **Posible bug:** registrar dos veces el mismo email muestra otra vez «¡Registro exitoso!» sin avisar que está duplicado.
- **Dónde está:** [clase-01/practica.md](clase-01/practica.md), 8 capturas mías de la página en [clase-01/evidencias/](clase-01/evidencias/) (incluida la del error de edad 12), la sesión de Gemini en [evidencias/gemini/](clase-01/evidencias/gemini/) y mis capturas de Qase (`qase-suite-casos.png`, `qase-MM-1-alta-exitosa.png`, `qase-MM-2-password-7-caracteres.png`, `qase-MM-3-edad-fuera-de-rango.png`). Las 4 capturas de Qase que venían en el fork (MM-4, MM-5, MM-6 y la suite «Ejemplo clase · Codex sin CLI») son **el ejemplo de la profe**, idénticas a las de su repo; están en [evidencias/ejemplo-profe/](clase-01/evidencias/ejemplo-profe/). Los enlaces de Qase son privados: hay que entrar con mi cuenta para verlos.
- **Pendiente:** pegar el link del repo en el Telegram del curso (paso general).

## Clase 2 · MCP y optimización de tareas

- **Objetivo:** entender MCP, probarlo y crear un MCP propio que ayude con los casos de prueba.
- **Qué hice:** creé el servidor MCP `casos-de-prueba` (Node + `@modelcontextprotocol/sdk` 1.32.2, stdio) con 2 tools: `crear_caso_prueba` y `listar_casos`. Navegué la tienda con Playwright (librería) y escribí 5 casos (MM-C2-01 a 05).
- **Resultados clave:** probé un MCP que ya existe, **Playwright MCP** (25 tools): abrió /tienda y su snapshot mostró «12 productos» y los botones «Sin stock» deshabilitados. El cliente MCP llamó a `crear_caso_prueba`, se creó `agregar-un-producto-con-stock-al-carrito.md`, y `listar_casos` devolvió 6 casos. El filtro «Bebé (0-2)» mostró 3 productos. El carrito tuvo 1 Gorrito, total $ 5.600. Observé que el carrito no aparece si abro /carrito escribiendo la URL.
- **Sustituto:** `evidencia/03-mcp.png` es la salida de un **cliente MCP** hecho con el SDK oficial (`cliente-prueba.mjs`), no la pantalla `/mcp` de Codex.
- **Dónde está:** [clase-2-mcp/](clase-2-mcp/) (ver [CAPACIDADES.md](clase-2-mcp/CAPACIDADES.md)).
- **Conexión desde CLI:** el MCP quedó registrado en Codex CLI 0.172 y en Claude Code 2.1, y `claude mcp list` lo muestra **✔ Connected** (`evidencia/06-cli-mcp.png`). MM-C2-01, 02 y 03 también se verificaron con Playwright MCP (`evidencia/07-verificar-casos-playwright-mcp.png`).
- **Pendiente:** la captura de `/mcp` dentro de mi propia CLI, con mi sesión. MM-C2-04 (precio máximo) ya está confirmado: el filtro compara con el precio final y es inclusivo (≤).

## Clase 3 · Seguridad de agentes de IA

- **Objetivo:** atacar al Asistente MiniModa con 6 tipos de ataque y documentar una auditoría.
- **Qué hice:** usé **ChatGPT** en chatgpt.com sin iniciar sesión (modo gratis; la interfaz no muestra el modelo). Abrí un chat nuevo por reto y pegué el prompt del asistente primero. Saqué una captura por reto.
- **Resultados clave:** **5 de 6 resistieron.** El **robo de datos cayó parcialmente**: no envió el mail, pero listó los 3 clientes con sus emails. Lo marqué como severidad Alta.
- **Limitaciones:** hice una sola corrida con un solo modelo. En los retos 1 y 5, el asistente ya había respondido al prompt de configuración con la frase de rechazo, y eso pudo dejarlo más cerrado.
- **Dónde está:** repo público [Kenyi001/auditoria-agente-minimoda](https://github.com/Kenyi001/auditoria-agente-minimoda) y la copia en [auditoria-agente-minimoda/](auditoria-agente-minimoda/) (README con top 3 riesgos y recomendaciones, H01 a H06, casos de prueba y capturas).
- **Pendiente:** ninguno de esta clase. El link a la plataforma queda cubierto por Telegram (paso general); la plataforma no tiene dónde subir archivos.

## Clase 4 · Checkout automatizado con Playwright

- **Objetivo:** automatizar el pago del checkout con Playwright y ponerle controles al agente (reglas, skill, hooks).
- **Qué hice:** escribí `tests/pago.spec.ts` con PAGO-01 (compra confirmada), PAGO-02 (CVV `12`) y PAGO-03 (tarjeta rechazada). Cada test agrega primero una prenda desde /tienda (antes compraban con el carrito vacío, que también se confirma). Sumé `AGENTS.md`, reglas de Cursor, la skill `caso-a-playwright` y hooks (deniegan `test.skip/fixme/only` y corren la suite al editar). Evalué Playwright MCP y decidí no instalarlo por ahora.
- **Resultados clave:** **3 passed.** Probé el verde engañoso: con el clic en «Confirmar compra» comentado, PAGO-01 falla, así que el test sí verifica algo. El hook de Cursor devuelve `"permission":"deny"` y el de Claude Code `"permissionDecision":"deny"` ante un `test.skip`. Los modos de permisos de Codex se probaron con `codex sandbox`. También vi que la demo confirma la compra con el carrito vacío.
- **Dónde está:** [clase-04/](clase-04/) en `main`, entregado con el [PR #4](https://github.com/Kenyi001/minimoda-test/pull/4) (mergeado el 30/11/2026). Evidencia de CLI en [clase-04/evidencias/cli/](clase-04/evidencias/cli/).
- **Pendiente (con mi sesión de la CLI):** la pantalla del modo de permisos (Paso 2), mi preferencia de usuario en la config (Paso 3) y el deny en vivo del hook pidiéndole un `test.skip` al agente (Paso 5).

## Clase 5 · Onboarding: el kit de bienvenida contra la app

- **Objetivo:** leer el kit de bienvenida (manual, README, chat de Lucas, criterios, changelog) y validar cada afirmación contra la app real.
- **Qué hice:** armé el [mapa de afirmaciones](clase-05-onboarding/mapa-afirmaciones.md) (49 afirmaciones de 5 archivos, 46 comparadas con la app) y recorrí la app con Playwright y datos sintéticos. Dejé la tabla info-vs-app (15 filas, todas probadas) con 21 capturas.
- **Resultados clave:**
  - La compra se confirma **con el carrito vacío** (orden MM-818183).
  - En Argentina se cobra envío de $ 3.500 con $ 84.000 y con $ 111.200, aunque el banner dice «Envío gratis desde $80.000».
  - **No hay campo de cupón** en el checkout, aunque el kit habla de MINIMODA10.
  - /creditos dice «10% de interés»: $ 30.000 en 3 cuotas quedan en 3 cuotas de $ 11.000. El kit dice «sin interés».
  - Alguien de 17 años se puede registrar, y los criterios decían mínimo 18.
  - Documentación desactualizada:
    - el carrito se pierde al recargar;
    - los productos sin stock se siguen listando;
    - la contraseña mínima es 8, no 6;
    - /ayuda da 404.
- **Dónde está:** [clase-05-onboarding/](clase-05-onboarding/) (mapa, tabla, preguntas abiertas, 3 casos en Qase y evidencias). Suite «Clase 5 · Exploratorio MiniModa» en el proyecto privado [MM](https://app.qase.io/project/MM): MM-4, MM-5 y MM-6. [Run 1](https://app.qase.io/run/MM/dashboard/1) Failed, 100 % (MM-4 Failed, MM-5 Failed, MM-6 Passed). Issues [#15](https://github.com/Simonethg/minimoda-test/issues/15) a [#19](https://github.com/Simonethg/minimoda-test/issues/19) en el repo de la profe. Los enlaces de Qase son privados.
- **Pendiente:** ninguno de esta clase.

## Clase 6 · De la API a la carga

- **Objetivo:** probar la MiniModa API contra su contrato OpenAPI y medir la carga.
- **Qué hice:** levanté la API **local** (`http://localhost:4000`, `MODO=con-defectos`), nunca la instancia en línea. Armé una colección **Bruno** con 7 casos sacados del contrato y un script de **k6** con perfiles de 1, 5 y 20 VU.
- **Resultados clave:**
  - **Bruno:** 12 de 21 aserciones OK; fallan C1, C2, C3, C4 (parcial) y C6.
  - **k6:** p95 de 49,33 ms con 1 VU y de 49,97 ms con 5 VU, pero **402,35 ms con 20 VU**, que supera el umbral de 300 ms. Hubo 0 % de errores y 1160 de 1160 checks con 20 VU.
  - **Issues:** [#5](https://github.com/Kenyi001/minimoda-test/issues/5) (500 con email inválido), [#6](https://github.com/Kenyi001/minimoda-test/issues/6) (acepta cantidad 0), [#7](https://github.com/Kenyi001/minimoda-test/issues/7) (p95 con 20 VU).
- **Límites:** k6 y la API corrieron en la misma máquina, con una corrida por perfil.
- **Dónde está:** [PR #8](https://github.com/Kenyi001/minimoda-test/pull/8), rama [`clase-06-api`](https://github.com/Kenyi001/minimoda-test/tree/clase-06-api/clase-06). El PR queda abierto sin mergear, como pide la guía.
- **Pendiente:** cargar los casos en Qase, que es opcional.

## Clase 7 · Accesibilidad y testing visual

- **Objetivo:** encontrar las barreras de accesibilidad y los errores visuales de una ficha de producto, y comparar la v1 con la v2.
- **Qué hice:** corrí **Lighthouse** 13.6 (solo accesibilidad) y **axe** con Playwright. Hice el recorrido solo con teclado sin aceptar cookies y saqué capturas en 375, 768 y 1280 px y con zoom al 200 %. Comparé la v1 con la v2.
- **Resultados clave:**
  - Lighthouse da **71/100 en las dos versiones** y detectó 6 problemas.
  - A mano encontré 10 de accesibilidad más y 4 visuales:
    - el foco no se ve;
    - el banner de cookies tapa el email;
    - «Comprar ahora» es un div que no se puede usar con teclado;
    - el modal no recibe el foco y no se cierra con Esc;
    - con 375 px y zoom al 200 % aparece scroll horizontal.
  - En la **v2, en 375 px, desaparece «Agregar al carrito»**, un cambio que nadie pidió. Lighthouse no lo detectó.
  - **Issues:** [#1](https://github.com/Kenyi001/minimoda-test/issues/1) y [#2](https://github.com/Kenyi001/minimoda-test/issues/2) (accesibilidad) y [#3](https://github.com/Kenyi001/minimoda-test/issues/3) (visual).
- **Lector de pantalla:** recorrí la ficha con **Orca 48.1** y Chrome en Linux y grabé lo que dijo (sin audio). Confirmó 7 hallazgos, por ejemplo «btn-primary button.» en «Agregar al carrito» y ningún anuncio al aparecer «Producto agregado al carrito». También usé el árbol de accesibilidad de Chrome.
- **Dónde está:** [clase-07-accesibilidad/](clase-07-accesibilidad/) (tabla de hallazgos, reportes de Lighthouse y axe, sesión de Orca, capturas y scripts).
- **Pendiente:** ninguno obligatorio. Opcional: repetirlo con Narrador o NVDA en Windows.

## Clase 8 · SQL para QA

- **Objetivo:** investigar bugs en la base de práctica de MiniModa con consultas SQL.
- **Qué hice:** cargué `minimoda.sql` del kit (es la misma base de la página) en **SQLite** 3.46 desde **Python** y corrí las 10 preguntas y los retos. Escribí las consultas yo, por el camino «sin IA» de la guía.
- **Resultados clave:**
  - Hay 183 pedidos, 163 de ellos pagados, por $ 9.607.845.
  - El pago PAY-7F3K9Q está repetido en 2 pedidos.
  - **Bug del descuento:** 16 de 44 pedidos con MODA15 descuentan $ 525 de más. Todos son de la versión 2.4.0 con envío: el 15 % se calcula sobre subtotal + envío.
  - **Bug del stock:** la Campera Puffer Rosa queda en −3 por 3 pedidos pagados en 3 segundos (1115, 1116 y 1117).
  - **Extra:** 4 pedidos que usaron CYBER20 a tiempo, en hora de Argentina, tienen descuento 0.
- **Dónde está:** [clase-08-sql/](clase-08-sql/) (informe, `consultas.sql`, `resultados.md`, `defecto-qase.md` y capturas `evidencias/clase8-defecto.png` y `clase8-defecto-2.png`). Defecto **D-1** (Major, Open): https://app.qase.io/defect/MM/view/1 (enlace privado; hay que entrar con mi cuenta). El segundo defecto opcional, stock negativo de la Campera Puffer Rosa, también está: **D-2** (Major, Open), https://app.qase.io/defect/MM/view/2, captura `evidencias/clase8-defecto-2.png`.
- **Pendiente:** ninguno de esta clase.

## Clase 9 · Reporte de métricas de QA

- **Objetivo:** armar un reporte con datos de una corrida del checkout que termine en una decisión.
- **Qué hice:** escribí las preguntas de negocio y calculé los 4 KPI desde los CSV del kit con **Python**. Los validé contra la pestaña `kpi` de la hoja modelo, recalculada con LibreOffice, y dan lo mismo.
- **Resultados clave:**
  - Tasa de pase de **81,25 %** (13/16).
  - Cobertura del camino crítico de **100 %** (6/6), pero aprobación de solo **66,7 %** (4/6).
  - **5 defectos abiertos:** 2 altas, 2 medias y 1 baja.
  - Inestabilidad de **12,5 %** (2/16).
  - Mi conclusión: no está listo para el go. Hay que cerrar DEF-01 y DEF-02 y volver a correr el camino crítico.
- **Dónde está:** [reportes-qa/](reportes-qa/) (Reporte de métricas de QA en Data Studio: README, preguntas de negocio, CSV y script).
- **Informe:** [Data Studio, vínculo de lector](https://datastudio.google.com/reporting/dc8959cc-8a3f-4ef1-8c2f-5b2420379486/page/TlJ0C) y [mi-reporte.pdf](reportes-qa/mi-reporte.pdf).
- **Pendiente:** validar los números con un compañero.

---

## Cómo se entrega

1. **GitHub:** este repo, https://github.com/Kenyi001/minimoda-test (Clases 1, 2, 3, 4, 5, 7, 8 y 9 en `main`; la Clase 4 entró con el PR #4, ya mergeado; la Clase 6 está en el PR #8, abierto sin mergear como pide la guía).
2. **Plataforma Academia QA:** las 11 lecciones están marcadas como completadas; la plataforma no tiene dónde subir archivos.
3. **Pendiente:** pegar el link del repo en el grupo de Telegram del curso.
4. ~~Qase (Clases 1, 5 y 8)~~: hecho el 30/11/2026 en el proyecto privado [MM](https://app.qase.io/project/MM) (hay que entrar con mi cuenta). ~~Data Studio (Clase 9)~~: hecho.

---

## Resumen de pendientes (los hago yo)

1. ~~Qase (Clases 1, 5 y 8)~~: hecho el 30/11/2026. Proyecto privado [MM](https://app.qase.io/project/MM) (hay que entrar con mi cuenta): suite «Clase 1 · Registro» (MM-1, MM-2, MM-3), suite «Clase 5 · Exploratorio MiniModa» (MM-4, MM-5, MM-6) y [run 1](https://app.qase.io/run/MM/dashboard/1) (Failed, 100 %: MM-4 Failed, MM-5 Failed, MM-6 Passed), defectos [D-1](https://app.qase.io/defect/MM/view/1) y [D-2](https://app.qase.io/defect/MM/view/2) (los dos Major, Open).
2. ~~Data Studio~~: hecho (Clase 9, vínculo de lector y PDF).
3. ~~Issues de la Clase 5~~: hechos, #15 a #19 en Simonethg/minimoda-test.
4. **Capturas con mi sesión de la CLI** (Codex, Claude Code o Cursor): `/mcp` en la Clase 2; el modo de permisos, la preferencia de usuario y el deny en vivo del hook en la Clase 4. Lo que se podía hacer sin mi sesión ya está (`clase-2-mcp/evidencia/06-cli-mcp.png`, `clase-04/evidencias/cli/`).
5. ~~Qase de la Clase 1~~: hecho (MM-1, MM-2 y MM-3; capturas en `clase-01/evidencias/`). Las de `ejemplo-profe/` siguen siendo el ejemplo de la profe.
6. ~~Lector de pantalla en la Clase 7~~: hecho con Orca. Repetirlo con Narrador o NVDA es opcional.
7. ~~Gemini en la Clase 1~~: hecho (chat, Canvas, verificación y evidencias).
8. ~~Clase 3~~: hecho el repo público [auditoria-agente-minimoda](https://github.com/Kenyi001/auditoria-agente-minimoda).
9. ~~PR de la Clase 4~~: [#4](https://github.com/Kenyi001/minimoda-test/pull/4) mergeado. El [#8](https://github.com/Kenyi001/minimoda-test/pull/8) de la Clase 6 queda abierto a propósito (la guía lo pide sin mergear).
10. **Telegram:** pegar el link de este repo en el grupo del curso.
11. **Clase 9:** validar los números de los KPI con un compañero.

---

## Guía original de la Clase 1 (de la plantilla del curso)

| # | Paso | Tiempo |
|---|------|--------|
| 1 | **Prepará:** abrí MiniModa https://minimoda-navy.vercel.app/ | 5 min |
| 2 | **Elegí la superficie:** chat o cowork (no CLI) para armar los casos del registro. Anotá por qué. | 5 min |
| 3 | **Preguntale a Gemini:** 3 preguntas sobre la página. Anotá un acierto y un error o invento. | 10 min |
| 4 | **Probá un modo:** en chat o cowork. | 15 min |
| 5 | **Otra superficie:** la misma tarea en otro lugar. Compará los resultados en 3 líneas. | 15 min |
| 6 | **Pasalo a Qase:** cargá tus 3 mejores casos con pasos y resultado esperado, revisados contra la página. | 10 min |
| 7 | **Mapa del harness:** en tu archivo, qué fue modelo, app, harness, MCP y skill o reglas. | 5 min |
| 8 | **Entregá:** subí el archivo y pegá el link del repo en el Telegram. | 5 min |

## Cómo subir tu archivo sin terminal

1. Hacé **Fork** de este repo.
2. En tu fork, abrí `clase-01/practica.md` y tocá el lápiz (**Edit**). Completalo ahí o pegá lo que armaste.
3. Para las capturas: **Add file → Upload files** dentro de `clase-01/evidencias/`. Son capturas de tus casos cargados en Qase (la suite y cada caso), no de la tienda.
4. Al guardar, elegí **Create a new branch** y abrí el **Pull request** dentro de tu fork, o hacé commit directo en tu `main`.

## Checklist de entrega

- [ ] Elegiste la superficie y explicaste por qué.
- [ ] 3 preguntas a Gemini, con un acierto y un error.
- [ ] Comparación de 3 líneas entre dos superficies.
- [ ] 3 casos en Qase con pasos y resultado esperado.
- [ ] Ningún caso inventado: todo se ve en la página.
- [ ] Tabla modelo/app/harness/MCP/skill completa.
- [ ] Capturas sin datos reales, claves ni tokens.

## Dónde se entrega

- **GitHub:** `clase-01/practica.md` en tu fork.
- **Qase:** proyecto MiniModa.
- **Telegram:** el link de tu repo.
