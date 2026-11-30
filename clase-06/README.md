# Clase 6 · De la API a la carga, automatizada

- Informe: [`informe-api-y-carga.md`](informe-api-y-carga.md)
- Colección de Bruno: [`coleccion/`](coleccion/) (entorno `local` → `http://localhost:4000`)
- Salida de la colección por CLI: [`resultados/coleccion.txt`](resultados/coleccion.txt)
- Script de k6: [`k6/carga.js`](k6/carga.js) · resultados en [`k6/resultados/`](k6/resultados/)

## Cómo reproducir
```bash
# Terminal 1: API local (repo de referencia, carpeta api/)
cd minimoda-test/api && MODO=con-defectos node server.js

# Terminal 2: colección
npm install -g @usebruno/cli
cd clase-06/coleccion && bru run --env local > ../resultados/coleccion.txt

# Carga (solo localhost)
cd ../k6
k6 run -e VUS=1 carga.js > resultados/resumen-1-vu.txt
k6 run -e VUS=5 carga.js > resultados/resumen-5-vu.txt
K6_WEB_DASHBOARD=true K6_WEB_DASHBOARD_EXPORT=resultados/reporte-20-vu.html k6 run -e VUS=20 carga.js > resultados/resumen-20-vu.txt
```
