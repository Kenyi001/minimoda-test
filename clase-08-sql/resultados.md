### P1 ¿Cuántos pedidos hay en total?

```sql
SELECT COUNT(*) AS pedidos FROM pedidos;
```

**1 fila(s)**

| pedidos |
|---|
| 183 |

### P2 ¿Cuántos pedidos hay en cada estado?

```sql
SELECT estado, COUNT(*) AS pedidos FROM pedidos GROUP BY estado ORDER BY pedidos DESC;
```

**3 fila(s)**

| estado | pedidos |
|---|---|
| pagado | 163 |
| cancelado | 12 |
| pendiente | 8 |

### P3 ¿Cuántos clientes hay en cada ciudad?

```sql
SELECT ciudad, COUNT(*) AS clientes FROM clientes GROUP BY ciudad ORDER BY clientes DESC, ciudad;
```

**10 fila(s)**

| ciudad | clientes |
|---|---|
| La Plata | 6 |
| Mar del Plata | 6 |
| CABA | 5 |
| Montevideo | 5 |
| Neuquén | 5 |
| Rosario | 5 |
| Mendoza | 3 |
| Salta | 2 |
| Tucumán | 2 |
| Córdoba | 1 |

### P4 ¿Cuáles son los 5 productos más caros?

```sql
SELECT id, nombre, precio FROM productos ORDER BY precio DESC LIMIT 5;
```

**5 fila(s)**

| id | nombre | precio |
|---|---|---|
| 7 | Campera Puffer Rosa | 74000 |
| 6 | Zapatillas Urbanas Blancas | 62000 |
| 5 | Vestido Lino Arena | 45000 |
| 12 | Mochila Urbana Negra | 41000 |
| 3 | Jean Mom Celeste | 38000 |

### P5 ¿Qué productos tienen stock negativo?

```sql
SELECT id, sku, nombre, stock_inicial, stock_actual FROM productos WHERE stock_actual < 0;
```

**1 fila(s)**

| id | sku | nombre | stock_inicial | stock_actual |
|---|---|---|---|---|
| 7 | MM-CAM-07 | Campera Puffer Rosa | 12 | -3 |

### P6 ¿Cuántos pedidos usaron cada cupón y cuántos no usaron ninguno?

```sql
SELECT COALESCE(cupon,'(sin cupón)') AS cupon, COUNT(*) AS pedidos FROM pedidos GROUP BY cupon ORDER BY pedidos DESC;
```

**4 fila(s)**

| cupon | pedidos |
|---|---|
| (sin cupón) | 110 |
| MODA15 | 44 |
| CYBER20 | 19 |
| BIENVENIDA10 | 10 |

### P7 ¿Cuánto se cobró en total en los pedidos pagados?

```sql
SELECT COUNT(*) AS pedidos_pagados, SUM(total) AS total_cobrado FROM pedidos WHERE estado = 'pagado';
```

**1 fila(s)**

| pedidos_pagados | total_cobrado |
|---|---|
| 163 | 9607845 |

### P8 ¿Qué cliente gastó más, contando solo sus pedidos pagados?

```sql
SELECT c.id, c.nombre, COUNT(*) AS pedidos, SUM(p.total) AS gastado FROM pedidos p JOIN clientes c ON c.id = p.cliente_id WHERE p.estado = 'pagado' GROUP BY c.id ORDER BY gastado DESC LIMIT 3;
```

**3 fila(s)**

| id | nombre | pedidos | gastado |
|---|---|---|---|
| 17 | Micaela Romero | 7 | 629900 |
| 14 | Nicolás Vega | 9 | 577875 |
| 8 | Mateo Díaz | 8 | 539425 |

### P9 ¿Cuál es el producto más vendido en unidades, contando solo los pedidos pagados?

```sql
SELECT pr.id, pr.nombre, SUM(i.cantidad) AS unidades FROM items i JOIN pedidos p ON p.id = i.pedido_id JOIN productos pr ON pr.id = i.producto_id WHERE p.estado = 'pagado' GROUP BY pr.id ORDER BY unidades DESC LIMIT 3;
```

**3 fila(s)**

| id | nombre | unidades |
|---|---|---|
| 3 | Jean Mom Celeste | 32 |
| 11 | Camisa Oxford Azul | 30 |
| 9 | Medias Pack x3 | 30 |

### P10 ¿Hay algún pago (pago_ref) que aparezca en más de un pedido pagado?

```sql
SELECT pago_ref, COUNT(*) AS pedidos, GROUP_CONCAT(id) AS ids FROM pedidos WHERE estado = 'pagado' AND pago_ref IS NOT NULL GROUP BY pago_ref HAVING COUNT(*) > 1;
```

**1 fila(s)**

| pago_ref | pedidos | ids |
|---|---|---|
| PAY-7F3K9Q | 2 | 1083,1084 |

### 2A descuento guardado contra la regla

```sql
SELECT id, canal, version, subtotal, envio, descuento, ROUND(subtotal * 0.15) AS esperado, descuento - ROUND(subtotal * 0.15) AS diferencia FROM pedidos WHERE cupon = 'MODA15' AND descuento <> ROUND(subtotal * 0.15);
```

**16 fila(s)**

| id | canal | version | subtotal | envio | descuento | esperado | diferencia |
|---|---|---|---|---|---|---|---|
| 1074 | web | 2.4.0 | 38000 | 3500 | 6225 | 5700.0 | 525.0 |
| 1080 | web | 2.4.0 | 51500 | 3500 | 8250 | 7725.0 | 525.0 |
| 1082 | app | 2.4.0 | 27000 | 3500 | 4575 | 4050.0 | 525.0 |
| 1095 | app | 2.4.0 | 27000 | 3500 | 4575 | 4050.0 | 525.0 |
| 1096 | app | 2.4.0 | 31600 | 3500 | 5265 | 4740.0 | 525.0 |
| 1100 | app | 2.4.0 | 34000 | 3500 | 5625 | 5100.0 | 525.0 |
| 1101 | app | 2.4.0 | 29500 | 3500 | 4950 | 4425.0 | 525.0 |
| 1102 | app | 2.4.0 | 29500 | 3500 | 4950 | 4425.0 | 525.0 |
| 1122 | web | 2.4.0 | 40500 | 3500 | 6600 | 6075.0 | 525.0 |
| 1136 | app | 2.4.0 | 50000 | 3500 | 8025 | 7500.0 | 525.0 |
| 1138 | web | 2.4.0 | 41000 | 3500 | 6675 | 6150.0 | 525.0 |
| 1148 | app | 2.4.0 | 8500 | 3500 | 1800 | 1275.0 | 525.0 |
| 1154 | app | 2.4.0 | 24000 | 3500 | 4125 | 3600.0 | 525.0 |
| 1157 | app | 2.4.0 | 6500 | 3500 | 1500 | 975.0 | 525.0 |
| 1159 | web | 2.4.0 | 40300 | 3500 | 6570 | 6045.0 | 525.0 |
| 1171 | app | 2.4.0 | 9800 | 3500 | 1995 | 1470.0 | 525.0 |

### 2B ¿es la app, la versión o el envío?

```sql
SELECT version, canal, envio > 0 AS con_envio, COUNT(*) AS pedidos, SUM(descuento <> ROUND(subtotal * 0.15)) AS con_error FROM pedidos WHERE cupon = 'MODA15' GROUP BY version, canal, con_envio;
```

**8 fila(s)**

| version | canal | con_envio | pedidos | con_error |
|---|---|---|---|---|
| 2.3.1 | app | 0 | 3 | 0 |
| 2.3.1 | app | 1 | 6 | 0 |
| 2.3.1 | web | 0 | 2 | 0 |
| 2.3.1 | web | 1 | 7 | 0 |
| 2.4.0 | app | 0 | 8 | 0 |
| 2.4.0 | app | 1 | 11 | 11 |
| 2.4.0 | web | 0 | 2 | 0 |
| 2.4.0 | web | 1 | 5 | 5 |

### 2C hipótesis: descuento sobre subtotal + envío

```sql
SELECT id, subtotal, envio, descuento, ROUND((subtotal + envio) * 0.15) AS sobre_subtotal_mas_envio, descuento = ROUND((subtotal + envio) * 0.15) AS coincide FROM pedidos WHERE cupon = 'MODA15' AND descuento <> ROUND(subtotal * 0.15);
```

**16 fila(s)**

| id | subtotal | envio | descuento | sobre_subtotal_mas_envio | coincide |
|---|---|---|---|---|---|
| 1074 | 38000 | 3500 | 6225 | 6225.0 | 1 |
| 1080 | 51500 | 3500 | 8250 | 8250.0 | 1 |
| 1082 | 27000 | 3500 | 4575 | 4575.0 | 1 |
| 1095 | 27000 | 3500 | 4575 | 4575.0 | 1 |
| 1096 | 31600 | 3500 | 5265 | 5265.0 | 1 |
| 1100 | 34000 | 3500 | 5625 | 5625.0 | 1 |
| 1101 | 29500 | 3500 | 4950 | 4950.0 | 1 |
| 1102 | 29500 | 3500 | 4950 | 4950.0 | 1 |
| 1122 | 40500 | 3500 | 6600 | 6600.0 | 1 |
| 1136 | 50000 | 3500 | 8025 | 8025.0 | 1 |
| 1138 | 41000 | 3500 | 6675 | 6675.0 | 1 |
| 1148 | 8500 | 3500 | 1800 | 1800.0 | 1 |
| 1154 | 24000 | 3500 | 4125 | 4125.0 | 1 |
| 1157 | 6500 | 3500 | 1500 | 1500.0 | 1 |
| 1159 | 40300 | 3500 | 6570 | 6570.0 | 1 |
| 1171 | 9800 | 3500 | 1995 | 1995.0 | 1 |

### 2D extra: otros cupones contra su porcentaje

```sql
SELECT p.cupon, c.porcentaje, COUNT(*) AS pedidos, SUM(p.descuento <> ROUND(p.subtotal * c.porcentaje / 100.0)) AS con_error FROM pedidos p JOIN cupones c ON c.codigo = p.cupon GROUP BY p.cupon;
```

**3 fila(s)**

| cupon | porcentaje | pedidos | con_error |
|---|---|---|---|
| BIENVENIDA10 | 10 | 10 | 3 |
| CYBER20 | 20 | 19 | 9 |
| MODA15 | 15 | 44 | 16 |

### 2E regla 3: total = subtotal - descuento + envio

```sql
SELECT COUNT(*) AS pedidos_que_no_cumplen FROM pedidos WHERE total <> subtotal - descuento + envio;
```

**1 fila(s)**

| pedidos_que_no_cumplen |
|---|
| 0 |

### 3 ventas de la campera (producto 7) en orden

```sql
SELECT p.id, p.creado_en, p.estado, i.cantidad FROM items i JOIN pedidos p ON p.id = i.pedido_id WHERE i.producto_id = 7 ORDER BY p.creado_en;
```

**12 fila(s)**

| id | creado_en | estado | cantidad |
|---|---|---|---|
| 1012 | 2026-11-02 14:10:11 | pagado | 1 |
| 1029 | 2026-11-04 22:41:09 | pagado | 2 |
| 1036 | 2026-11-06 13:05:50 | pagado | 1 |
| 1056 | 2026-11-08 19:22:31 | cancelado | 1 |
| 1063 | 2026-11-09 21:47:02 | pagado | 1 |
| 1077 | 2026-11-11 16:30:44 | pagado | 2 |
| 1094 | 2026-11-13 12:02:19 | pagado | 1 |
| 1110 | 2026-11-14 18:55:40 | pagado | 2 |
| 1114 | 2026-11-14 23:09:13 | pagado | 2 |
| 1115 | 2026-11-14 23:15:02 | pagado | 1 |
| 1116 | 2026-11-14 23:15:03 | pagado | 1 |
| 1117 | 2026-11-14 23:15:05 | pagado | 1 |

### 3B unidades pagadas acumuladas vs stock_inicial

```sql
SELECT p.id, p.creado_en, datetime(p.creado_en,'-3 hours') AS hora_argentina, p.canal, p.version, i.cantidad, SUM(i.cantidad) OVER (ORDER BY p.creado_en, p.id) AS acumulado, pr.stock_inicial, pr.stock_inicial - SUM(i.cantidad) OVER (ORDER BY p.creado_en, p.id) AS stock_restante FROM items i JOIN pedidos p ON p.id = i.pedido_id JOIN productos pr ON pr.id = i.producto_id WHERE i.producto_id = 7 AND p.estado = 'pagado' ORDER BY p.creado_en, p.id;
```

**11 fila(s)**

| id | creado_en | hora_argentina | canal | version | cantidad | acumulado | stock_inicial | stock_restante |
|---|---|---|---|---|---|---|---|---|
| 1012 | 2026-11-02 14:10:11 | 2026-11-02 11:10:11 | app | 2.3.1 | 1 | 1 | 12 | 11 |
| 1029 | 2026-11-04 22:41:09 | 2026-11-04 19:41:09 | app | 2.3.1 | 2 | 3 | 12 | 9 |
| 1036 | 2026-11-06 13:05:50 | 2026-11-06 10:05:50 | web | 2.3.1 | 1 | 4 | 12 | 8 |
| 1063 | 2026-11-09 21:47:02 | 2026-11-09 18:47:02 | web | 2.3.1 | 1 | 5 | 12 | 7 |
| 1077 | 2026-11-11 16:30:44 | 2026-11-11 13:30:44 | app | 2.4.0 | 2 | 7 | 12 | 5 |
| 1094 | 2026-11-13 12:02:19 | 2026-11-13 09:02:19 | web | 2.4.0 | 1 | 8 | 12 | 4 |
| 1110 | 2026-11-14 18:55:40 | 2026-11-14 15:55:40 | app | 2.4.0 | 2 | 10 | 12 | 2 |
| 1114 | 2026-11-14 23:09:13 | 2026-11-14 20:09:13 | app | 2.4.0 | 2 | 12 | 12 | 0 |
| 1115 | 2026-11-14 23:15:02 | 2026-11-14 20:15:02 | app | 2.4.0 | 1 | 13 | 12 | -1 |
| 1116 | 2026-11-14 23:15:03 | 2026-11-14 20:15:03 | web | 2.4.0 | 1 | 14 | 12 | -2 |
| 1117 | 2026-11-14 23:15:05 | 2026-11-14 20:15:05 | web | 2.4.0 | 1 | 15 | 12 | -3 |

### 3C consistencia stock_actual = stock_inicial - unidades pagadas (todos los productos)

```sql
SELECT pr.id, pr.nombre, pr.stock_inicial, pr.stock_actual, COALESCE(SUM(CASE WHEN p.estado='pagado' THEN i.cantidad END),0) AS vendidas_pagadas, pr.stock_inicial - COALESCE(SUM(CASE WHEN p.estado='pagado' THEN i.cantidad END),0) AS esperado FROM productos pr LEFT JOIN items i ON i.producto_id = pr.id LEFT JOIN pedidos p ON p.id = i.pedido_id GROUP BY pr.id HAVING esperado <> pr.stock_actual OR pr.stock_actual < 0;
```

**1 fila(s)**

| id | nombre | stock_inicial | stock_actual | vendidas_pagadas | esperado |
|---|---|---|---|---|---|
| 7 | Campera Puffer Rosa | 12 | -3 | 15 | -3 |

### EXTRA CYBER20 a tiempo (hora Argentina) sin descuento correcto

```sql
SELECT p.id, p.creado_en, datetime(p.creado_en,'-3 hours') AS hora_ar, p.subtotal, p.descuento, ROUND(p.subtotal*0.20) AS esperado FROM pedidos p WHERE p.cupon='CYBER20' AND datetime(p.creado_en,'-3 hours') <= '2026-11-15 23:59:59' AND p.descuento <> ROUND(p.subtotal*0.20) ORDER BY p.creado_en;
```

**7 fila(s)**

| id | creado_en | hora_ar | subtotal | descuento | esperado |
|---|---|---|---|---|---|
| 1107 | 2026-11-14 15:30:00 | 2026-11-14 12:30:00 | 6500 | 2000 | 1300.0 |
| 1111 | 2026-11-14 19:21:00 | 2026-11-14 16:21:00 | 50000 | 10700 | 10000.0 |
| 1118 | 2026-11-14 23:45:00 | 2026-11-14 20:45:00 | 27000 | 6100 | 5400.0 |
| 1130 | 2026-11-16 00:18:40 | 2026-11-15 21:18:40 | 38000 | 0 | 7600.0 |
| 1131 | 2026-11-16 01:05:12 | 2026-11-15 22:05:12 | 51500 | 0 | 10300.0 |
| 1132 | 2026-11-16 01:41:57 | 2026-11-15 22:41:57 | 43800 | 0 | 8760.0 |
| 1133 | 2026-11-16 02:37:30 | 2026-11-15 23:37:30 | 41000 | 0 | 8200.0 |

### EXTRA cupones vigencia

```sql
SELECT * FROM cupones;
```

**3 fila(s)**

| codigo | porcentaje | vigente_desde | vigente_hasta | descripcion |
|---|---|---|---|---|
| BIENVENIDA10 | 10 | 2026-01-01 03:00:00 | 2027-01-01 02:59:59 | 10 % para cualquier compra |
| MODA15 | 15 | 2026-11-01 03:00:00 | 2026-12-01 02:59:59 | 15 % de noviembre |
| CYBER20 | 20 | 2026-11-13 03:00:00 | 2026-11-16 02:59:59 | 20 % Cyber MiniModa, del 13/11 al 15/11 inclusive (hora de Argentina) |
