# Reporte de métricas de QA · Checkout MiniModa · Clase 9

- [Ver interactivo](VINCULO_DE_LECTOR) — **PENDIENTE:** el informe de Data Studio lo tiene que crear Dax con su cuenta de Google y pegar acá el vínculo de **lector**.
- [Ver PDF](mi-reporte.pdf) — **PENDIENTE:** en Data Studio, Archivo › Descargar › PDF, y subirlo como `reportes-qa/mi-reporte.pdf`.

Datos: `resultados-largo.csv` (16 casos × 2 corridas, sin filas de totales) y `defectos.csv` (6 defectos), los CSV de ejemplo del kit de la clase 9. Sin datos personales.

Preguntas de negocio (Parte 0): [preguntas-negocio.md](preguntas-negocio.md).

Los KPI de abajo los calculé con `python3 calcular_kpis.py` (salida en `kpi-calculados.csv`) y los validé contra la pestaña `kpi` de la hoja modelo del kit (`Checkout-MiniModa-reporte-clase9.xlsx`, recalculada con LibreOffice): dan los mismos números. La guía pide validarlos también con un compañero o una compañera: **PENDIENTE (Dax)**.

## KPI (corrida 2 = corrida actual)

| Nombre | Fórmula | Valor | Decisión que informa |
|--------|---------|-------|----------------------|
| Tasa de pase | pasados / ejecutados (corrida 2) | **81,25 %** (13/16); igual que en la corrida 1 (13/16) | Si la corrida alcanza la meta de 95 % para el go: no la alcanza |
| Cobertura del camino crítico · aprobación del camino | ejecutados del camino / planificados · pasados del camino / ejecutados del camino | **100 %** (6/6) · **66,7 %** (4/6) | El camino está cubierto pero **no aprobado**: fallan CC-02 «Aplicar un cupón válido» y CC-05 «Confirmar el pedido» |
| Defectos abiertos por severidad | cantidad con estado = abierto (sin cerrados) | **5 abiertos**: 2 altas, 2 medias, 1 baja (DEF-06, alta, está cerrado y no entra) | Bloquean el go las 2 altas: DEF-01 (cupón MINI15 no aplica) y DEF-02 (pedido queda «pendiente» con total $0) |
| Inestabilidad | casos que cambiaron entre corrida 1 y 2 / ejecutados en las dos | **12,5 %** (2/16): OT-10 pasó → falló; OT-16 falló → pasó | Si los resultados son confiables o hay que investigar casos inestables antes de decidir |

## Conclusión y acción

Conclusión y acción: el checkout no está listo para el go. El camino crítico está cubierto al 100 % (6/6), pero solo aprobado al 66,7 % (4/6): fallan en las dos corridas CC-02 (cupón válido) y CC-05 (confirmar el pedido), y cada uno tiene una alta abierta (DEF-01 y DEF-02). El 81,25 % de pase no se movió entre corridas, así que no hubo mejora. Además la inestabilidad es 12,5 %: OT-10 (stock insuficiente) pasó a fallar, ligado a DEF-03, y OT-16 (checkout como invitada) cambió sin defecto asociado. Lo próximo es corregir DEF-01 y DEF-02 y volver a correr el camino crítico completo, y revisar OT-16 antes de confiar en su verde.

## Pendiente de Data Studio (Dax)

1. Hacer una copia de la hoja modelo o importar los dos CSV a Google Sheets.
2. Crear el informe en https://datastudio.google.com/ con: título, 4 cuadros de evaluación, un gráfico de defectos abiertos por severidad, una tabla de la corrida 2, un control (corrida o severidad) y el párrafo de conclusión de arriba.
3. Guardar, compartir con vínculo de **lector**, descargar el PDF como `mi-reporte.pdf` y reemplazar `VINCULO_DE_LECTOR` arriba.
