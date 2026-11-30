# Gemini clase 1 (modelo mostrado: «Neon», cuenta Pro)

Corrida del lunes 30 de noviembre de 2026, en Chrome en Linux, con mi cuenta de Gemini. La ejecutó mi asistente de IA, igual que el resto de las prácticas de este repo. Hubo dos chats en gemini.google.com (chat normal y modo Canvas); los links no los dejo acá porque no están compartidos.

Capturas: `01-pregunta1.png`, `02-pregunta2.png`, `03-pregunta3.png`, `04-modo1-prompt.png`, `05-modo2-prompt.png`.

## Pregunta 1: ¿Qué campos pide el formulario...?
El formulario de registro (Crear cuenta) en esa página solicita los siguientes campos:
- Nombre
- Email
- Contraseña (mínimo 8 caracteres)
- Confirmar contraseña
- Edad (número entero entre 13 y 120)
- País (selector con las opciones: Argentina, Chile, Uruguay, Paraguay, Bolivia, Perú, Colombia, México y España)
- Acepto los términos y condiciones (casilla de verificación)

## Pregunta 2: largo mínimo de contraseña y edad
- Contraseña: mínimo 8 caracteres.
- Edad: número entero entre 13 y 120 años.

## Pregunta 3: ¿Qué pasa si no acepto los términos?
El formulario no te dejará completar el registro y mostrará un error de validación indicando que debés aceptar los términos y condiciones.

Como la página está diseñada específicamente para practicar boundary testing y pruebas negativas, esa casilla funciona como un campo obligatorio para probar el bloqueo del envío cuando falta el consentimiento.

## Prompt QA - Modo 1 (chat normal, Neon)
### 1. Reglas visibles, particiones de equivalencia y valores límite
| Campo | Regla visible | Válidos | Inválidos | Límite |
|---|---|---|---|---|
| Nombre | Texto obligatorio (A VERIFICAR long. máx./mín.) | Lucía Gómez | "", "   " | A VERIFICAR (1 carácter vs. vacío) |
| Email | Formato correo | lucia.gomez@test.com | luciagomez.com, lucia@, @test.com, vacío | N/A |
| Contraseña | Mínimo 8 caracteres | Clave1234 (9) | Clave12 (7), vacío | 7 inválido, 8 válido, 9 válido |
| Confirmar contraseña | Debe coincidir | Clave1234 | Clave1235, vacío | N/A |
| Edad | Entero entre 13 y 120 | 25, 50 | 12, 121, 25.5, -5, abc, vacío | 12 inv; 13, 14 val; 119, 120 val; 121 inv |
| País | Selector lista cerrada (9 países) | Bolivia, Argentina, España | Opción por defecto (Seleccioná un país) | N/A |
| Aceptar términos | Checkbox obligatorio | Marcada | Desmarcada | N/A |

### 2. Casos de prueba
- TC-01 (high, functional) Registro exitoso con todos los datos válidos. Pre: formulario vacío en /registro. Pasos: Lucía Gómez; lucia.gomez@test.com; Clave123 / Clave123; edad 28; Bolivia; marcar términos; clic "Crear cuenta". Esperado: envío sin errores y confirmación (texto exacto: A VERIFICAR).
- TC-02 (high, boundary) Contraseña 7 caracteres. Carlos Ruiz, carlos@test.com, edad 30, Argentina, términos marcados; contraseña 1234567 en ambos; Crear cuenta. Esperado: bloqueo con error de mínimo 8 (texto: A VERIFICAR).
- TC-03 (high, negative) Contraseñas no coinciden. Ana Pérez, ana@test.com, 22, Chile, términos; Segura2026 vs Segura2025. Esperado: bloqueo, error de no coincidencia (A VERIFICAR).
- TC-04 (high, boundary) Edad 12. Mateo Silva, mateo@test.com, Password1 x2, Uruguay, términos; edad 12. Esperado: bloqueo, error fuera de rango (A VERIFICAR).
- TC-05 (medium, boundary) Edad 120. Elena Rojas, elena@test.com, Password1 x2, Perú, términos; edad 120. Esperado: acepta y registra (mensaje A VERIFICAR).
- TC-06 (high, negative) Sin aceptar términos. Diego Paz, diego@test.com, Password1 x2, 35, Colombia; términos desmarcados. Esperado: impide envío y error pidiendo aceptar términos (A VERIFICAR).
(Todos con Pre: estar en https://minimoda-navy.vercel.app/registro)

## Prompt QA - Modo 2 (Canvas, Neon) — documento "Plan de Pruebas QA - Registro Minimoda"
Nota de Gemini: "No se pudo acceder directamente al DOM en vivo de la URL..." por lo que todas las reglas específicas (longitudes, rangos de edad, países, mensajes) quedan "A VERIFICAR". Referencias genéricas: nombre mín 2 / máx 50-100; contraseña mín 6 u 8; edad ej. 18 mín, 100 o 120 máx (todo A VERIFICAR).
Reglas por campo: Nombre (obligatorio, texto, trim, longitud), Email (formato, unicidad, a@b.co, 254 máx), Contraseña (enmascarada, complejidad, mín-1/mín/máx), Confirmar (coincidir, sensible a mayúsculas), Edad (numérica, rango, sin negativos/decimales/letras), País (select, opción por defecto inválida, primera/última), Términos (checkbox obligatorio).
Casos:
- TC-01 (high, functional) Registro exitoso: Lucía Fernández; qa.registro01@ejemplo.com; Minimoda2026! x2; 28; Argentina (A VERIFICAR); términos. Esperado: confirmación (texto A VERIFICAR).
- TC-02 (high, negative) Formulario vacío y términos sin aceptar. Esperado: no se envía; errores en campos obligatorios y términos (A VERIFICAR).
- TC-03 (high, negative) Contraseñas no coinciden: Martín Gómez; martin.gomez@ejemplo.com; ClaveSegura123! vs ClaveSegura124!; 30. Esperado: error en Confirmar contraseña (A VERIFICAR).
- TC-04 (medium, negative) Email inválido sofiaparedes.ejemplo.com (sin @); Sofía Paredes; edad 24. Esperado: bloqueo con error de formato (A VERIFICAR).
- TC-05 (medium, boundary) Edad límite inferior: asume mín 18 (A VERIFICAR); probar 17 (rechazo) y 18 (acepta).
- TC-06 (low, boundary) Nombre: "   ", "A", 101 caracteres; resto válido. Esperado según regla real (A VERIFICAR).
