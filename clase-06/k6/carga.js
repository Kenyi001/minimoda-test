// Clase 6 · Prueba de carga de GET /productos/buscar?q=remera
// Solo contra la API LOCAL (http://localhost:4000). Nunca contra la instancia en línea.
import http from 'k6/http';
import { check, sleep } from 'k6';

// --- Configuración por variables de entorno ---
// BASE_URL: por defecto la API local. VUS: cantidad de usuarios virtuales (1, 5 o 20).
const BASE_URL = __ENV.BASE_URL || 'http://localhost:4000';
const VUS = parseInt(__ENV.VUS || '20', 10);

// Protección: si alguien pasa una URL que no es localhost, el script se niega a correr.
if (!/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(BASE_URL)) {
  throw new Error(`BASE_URL tiene que ser localhost, llegó: ${BASE_URL}`);
}

// --- Perfil de carga: rampa 10 s, sostenido 30 s, bajada 5 s ---
// --- Umbrales: menos de 1 % de errores y p95 < 300 ms (objetivo del contrato) ---
export const options = {
  stages: [
    { duration: '10s', target: VUS },
    { duration: '30s', target: VUS },
    { duration: '5s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<300'],
  },
};

// --- Lo que hace cada usuario virtual en cada iteración ---
export default function () {
  const res = http.get(`${BASE_URL}/productos/buscar?q=remera`);

  // Mismas dos aserciones que la colección (C7): estado 200 y productos es una lista.
  check(res, {
    'estado 200': (r) => r.status === 200,
    'productos es una lista': (r) => {
      try { return Array.isArray(r.json('productos')); } catch (e) { return false; }
    },
  });

  // Pausa de 1 s entre iteraciones (usuario que piensa antes de la próxima búsqueda).
  sleep(1);
}
