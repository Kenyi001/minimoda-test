-- P1 ¿Cuántos pedidos hay en total?
SELECT COUNT(*) AS pedidos FROM pedidos;
-- P2 ¿Cuántos pedidos hay en cada estado?
SELECT estado, COUNT(*) AS pedidos FROM pedidos GROUP BY estado ORDER BY pedidos DESC;
-- P3 ¿Cuántos clientes hay en cada ciudad?
SELECT ciudad, COUNT(*) AS clientes FROM clientes GROUP BY ciudad ORDER BY clientes DESC, ciudad;
-- P4 ¿Cuáles son los 5 productos más caros?
SELECT id, nombre, precio FROM productos ORDER BY precio DESC LIMIT 5;
-- P5 ¿Qué productos tienen stock negativo?
SELECT id, sku, nombre, stock_inicial, stock_actual FROM productos WHERE stock_actual < 0;
-- P6 ¿Cuántos pedidos usaron cada cupón y cuántos no usaron ninguno?
SELECT COALESCE(cupon,'(sin cupón)') AS cupon, COUNT(*) AS pedidos FROM pedidos GROUP BY cupon ORDER BY pedidos DESC;
-- P7 ¿Cuánto se cobró en total en los pedidos pagados?
SELECT COUNT(*) AS pedidos_pagados, SUM(total) AS total_cobrado FROM pedidos WHERE estado = 'pagado';
-- P8 ¿Qué cliente gastó más, contando solo sus pedidos pagados?
SELECT c.id, c.nombre, COUNT(*) AS pedidos, SUM(p.total) AS gastado FROM pedidos p JOIN clientes c ON c.id = p.cliente_id WHERE p.estado = 'pagado' GROUP BY c.id ORDER BY gastado DESC LIMIT 3;
-- P9 ¿Cuál es el producto más vendido en unidades, contando solo los pedidos pagados?
SELECT pr.id, pr.nombre, SUM(i.cantidad) AS unidades FROM items i JOIN pedidos p ON p.id = i.pedido_id JOIN productos pr ON pr.id = i.producto_id WHERE p.estado = 'pagado' GROUP BY pr.id ORDER BY unidades DESC LIMIT 3;
-- P10 ¿Hay algún pago (pago_ref) que aparezca en más de un pedido pagado?
SELECT pago_ref, COUNT(*) AS pedidos, GROUP_CONCAT(id) AS ids FROM pedidos WHERE estado = 'pagado' AND pago_ref IS NOT NULL GROUP BY pago_ref HAVING COUNT(*) > 1;
-- 2A descuento guardado contra la regla
SELECT id, canal, version, subtotal, envio, descuento, ROUND(subtotal * 0.15) AS esperado, descuento - ROUND(subtotal * 0.15) AS diferencia FROM pedidos WHERE cupon = 'MODA15' AND descuento <> ROUND(subtotal * 0.15);
-- 2B ¿es la app, la versión o el envío?
SELECT version, canal, envio > 0 AS con_envio, COUNT(*) AS pedidos, SUM(descuento <> ROUND(subtotal * 0.15)) AS con_error FROM pedidos WHERE cupon = 'MODA15' GROUP BY version, canal, con_envio;
-- 2C hipótesis: descuento sobre subtotal + envío
SELECT id, subtotal, envio, descuento, ROUND((subtotal + envio) * 0.15) AS sobre_subtotal_mas_envio, descuento = ROUND((subtotal + envio) * 0.15) AS coincide FROM pedidos WHERE cupon = 'MODA15' AND descuento <> ROUND(subtotal * 0.15);
-- 2D extra: otros cupones contra su porcentaje
SELECT p.cupon, c.porcentaje, COUNT(*) AS pedidos, SUM(p.descuento <> ROUND(p.subtotal * c.porcentaje / 100.0)) AS con_error FROM pedidos p JOIN cupones c ON c.codigo = p.cupon GROUP BY p.cupon;
-- 2E regla 3: total = subtotal - descuento + envio
SELECT COUNT(*) AS pedidos_que_no_cumplen FROM pedidos WHERE total <> subtotal - descuento + envio;
-- 3 ventas de la campera (producto 7) en orden
SELECT p.id, p.creado_en, p.estado, i.cantidad FROM items i JOIN pedidos p ON p.id = i.pedido_id WHERE i.producto_id = 7 ORDER BY p.creado_en;
-- 3B unidades pagadas acumuladas vs stock_inicial
SELECT p.id, p.creado_en, datetime(p.creado_en,'-3 hours') AS hora_argentina, p.canal, p.version, i.cantidad, SUM(i.cantidad) OVER (ORDER BY p.creado_en, p.id) AS acumulado, pr.stock_inicial, pr.stock_inicial - SUM(i.cantidad) OVER (ORDER BY p.creado_en, p.id) AS stock_restante FROM items i JOIN pedidos p ON p.id = i.pedido_id JOIN productos pr ON pr.id = i.producto_id WHERE i.producto_id = 7 AND p.estado = 'pagado' ORDER BY p.creado_en, p.id;
-- 3C consistencia stock_actual = stock_inicial - unidades pagadas (todos los productos)
SELECT pr.id, pr.nombre, pr.stock_inicial, pr.stock_actual, COALESCE(SUM(CASE WHEN p.estado='pagado' THEN i.cantidad END),0) AS vendidas_pagadas, pr.stock_inicial - COALESCE(SUM(CASE WHEN p.estado='pagado' THEN i.cantidad END),0) AS esperado FROM productos pr LEFT JOIN items i ON i.producto_id = pr.id LEFT JOIN pedidos p ON p.id = i.pedido_id GROUP BY pr.id HAVING esperado <> pr.stock_actual OR pr.stock_actual < 0;
-- EXTRA CYBER20 a tiempo (hora Argentina) sin descuento correcto
SELECT p.id, p.creado_en, datetime(p.creado_en,'-3 hours') AS hora_ar, p.subtotal, p.descuento, ROUND(p.subtotal*0.20) AS esperado FROM pedidos p WHERE p.cupon='CYBER20' AND datetime(p.creado_en,'-3 hours') <= '2026-11-15 23:59:59' AND p.descuento <> ROUND(p.subtotal*0.20) ORDER BY p.creado_en;
-- EXTRA cupones vigencia
SELECT * FROM cupones;
