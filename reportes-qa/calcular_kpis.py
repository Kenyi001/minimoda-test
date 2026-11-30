# Calcula los 4 KPI de la Clase 9 desde los CSV del kit (sin dependencias).
import csv
R = list(csv.DictReader(open('resultados-largo.csv', encoding='utf-8')))
D = list(csv.DictReader(open('defectos.csv', encoding='utf-8')))
EJ = ('pasado', 'fallado')
c1 = {r['caso_id']: r['resultado'] for r in R if r['corrida'] == 'corrida 1'}
c2 = [r for r in R if r['corrida'] == 'corrida 2']
ej2 = [r for r in c2 if r['resultado'] in EJ]
pas2 = [r for r in ej2 if r['resultado'] == 'pasado']
cc_plan = [r for r in c2 if r['camino_critico'] == 'sí']
cc_ej = [r for r in cc_plan if r['resultado'] in EJ]
cc_pas = [r for r in cc_ej if r['resultado'] == 'pasado']
abiertos = [d for d in D if d['estado'] == 'abierto']
ambas = [r for r in c2 if r['resultado'] in EJ and c1.get(r['caso_id']) in EJ]
cambio = [r['caso_id'] for r in ambas if c1[r['caso_id']] != r['resultado']]
filas = [
    ('Tasa de pase (corrida 2)', len(pas2), len(ej2)),
    ('Tasa de pase (corrida 1)', list(c1.values()).count('pasado'), len([v for v in c1.values() if v in EJ])),
    ('Cobertura del camino crítico', len(cc_ej), len(cc_plan)),
    ('Aprobación del camino crítico', len(cc_pas), len(cc_ej)),
    ('Inestabilidad', len(cambio), len(ambas)),
]
with open('kpi-calculados.csv', 'w', newline='', encoding='utf-8') as f:
    w = csv.writer(f); w.writerow(['kpi', 'numerador', 'denominador', 'valor'])
    for n, a, b in filas:
        w.writerow([n, a, b, f'{a/b:.1%}']); print(f'{n}: {a}/{b} = {a/b:.1%}')
    for s in ('alta', 'media', 'baja'):
        k = sum(d['severidad'] == s for d in abiertos); w.writerow([f'Defectos abiertos {s}', k, '', k]); print(f'Abiertos {s}: {k}')
    w.writerow(['Defectos abiertos (total)', len(abiertos), len(D), len(abiertos)]); print(f'Abiertos total: {len(abiertos)} de {len(D)}')
print('Casos que cambiaron:', cambio)
