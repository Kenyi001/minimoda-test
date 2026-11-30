# Clase 5 · Onboarding con IA · Kit de bienvenida MiniModa vs. la app

**Alumno:** Dax Tellez (Kenyi001) · Comparación con la app: lunes 30/11/2026, 11:50–12:00 (hora de Bolivia, UTC-4).

La guía pide `clase-05/…`; acá está en `clase-05-onboarding/` con los mismos archivos.

| Entregable | Archivo | Estado |
|---|---|---|
| Mapa de afirmaciones | [mapa-afirmaciones.md](mapa-afirmaciones.md) | Listo (49 afirmaciones de 5 archivos; 46 comparadas con la app) |
| Tabla info vs. app | [tabla-info-vs-app.md](tabla-info-vs-app.md) | Listo (15 filas, cada una probada en la app) |
| Preguntas abiertas | [preguntas-abiertas.md](preguntas-abiertas.md) | Listo |
| 3 casos en Qase + run | [casos-qase.md](casos-qase.md) | Cargados en el proyecto privado [MM](https://app.qase.io/project/MM): MM-4, MM-5 y MM-6. [Run 1](https://app.qase.io/run/MM/dashboard/1) Failed (MM-4 Failed, MM-5 Failed, MM-6 Passed, 100 %). Capturas: `evidencias/clase5-suite.png`, `evidencias/clase5-run.png`. Los enlaces de Qase son privados. |
| Issues en Simonethg/minimoda-test | [issues-candidatos.md](issues-candidatos.md) | Abiertos: [#15](https://github.com/Simonethg/minimoda-test/issues/15), [#16](https://github.com/Simonethg/minimoda-test/issues/16), [#17](https://github.com/Simonethg/minimoda-test/issues/17), [#18](https://github.com/Simonethg/minimoda-test/issues/18), [#19](https://github.com/Simonethg/minimoda-test/issues/19) |

Evidencias: `evidencias/` (capturas reales de la app y de Qase: `clase5-suite.png`, `clase5-run.png`). Scripts de Playwright usados: `scripts/`.

## Resumen de lo encontrado

- **Carrito vacío:** la compra se confirma (Orden MM-818183), contra manual, criterios y changelog.
- **Envío gratis:** el banner dice desde $80.000, pero en Argentina se cobró $3.500 con $84.000 y con $111.200.
- **Cupón MINIMODA10:** no hay campo de cupón en el checkout.
- **Créditos:** la página dice «10 % de interés» (3 cuotas de $11.000 por $30.000), y el kit y las fichas dicen «sin interés».
- **Documentación desactualizada:** carrito (se pierde al recargar, como dijo Lucas), productos sin stock (se listan con botón deshabilitado), contraseña (8, no 6), /ayuda (404).
- **Necesita decisión:** edad mínima (17 se registra; criterios decían 18).
