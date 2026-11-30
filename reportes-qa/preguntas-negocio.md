# Parte 0 · Preguntas de negocio · Checkout MiniModa

- **Decisión:** ¿se puede dar el go al checkout de MiniModa con la corrida 2, o hay que frenar y corregir antes?
- **Quién la toma:** el PO de MiniModa, con el equipo de pruebas.
- **Preguntas y KPI:**

| # | Pregunta de negocio | KPI | Numerador / denominador | Meta de ejemplo |
|---|---|---|---|---|
| 1 | ¿Pasó la corrida actual? | Tasa de pase (corrida 2) | casos pasados / casos ejecutados en la corrida 2 | ≥ 95 % |
| 2 | ¿El camino crítico de compra está cubierto **y** aprobado? | Cobertura del camino crítico + aprobación del camino | ejecutados del camino / planificados (CC-01 a CC-06) · pasados del camino / ejecutados del camino | cobertura 100 % y aprobación 100 % |
| 3 | ¿Quedan defectos abiertos que bloqueen la salida, y de qué severidad? | Defectos abiertos por severidad | cantidad con estado = abierto, por alta / media / baja (los cerrados no entran) | 0 altas abiertas |
| 4 | ¿Los resultados son estables entre corridas? | Inestabilidad | casos que cambiaron de resultado entre corrida 1 y 2 / casos ejecutados en las dos | ≤ 5 % |
