# Constitución de Contéstame

Contéstame ayuda a las personas consumidoras en España a reclamar a las empresas y a hacer cumplir los
plazos legales de respuesta. Estos principios mandan sobre cualquier spec, plan o línea de código.
Lo que está en **DEBE** no se negocia sin enmienda.

## Principios

### I. La spec va primero
Ninguna funcionalidad se implementa sin `spec.md` aprobada por el propietario del producto, seguida de
`plan.md` y `tasks.md`. Una spec cada vez, una rama por spec. La spec describe qué y por qué; el plan, cómo.

Todo cambio que altere el comportamiento visible, los datos, una regla legal o un contrato de la API pasa
por Spec Kit: o es una spec nueva, o es una enmienda aprobada de la spec a la que pertenece (con su
`plan.md` y `tasks.md` al día) antes de tocar el código. Solo se salta la spec lo que no cambia ese
comportamiento: erratas, comentarios, formato, actualización de dependencias sin efecto visible,
regeneración del cliente de la API y arreglos que devuelven al código lo que la spec ya dice. En la duda,
se trata como cambio y pasa por la spec.

### II. La ley es datos versionados
- Cada regla (plazo, ámbito, artículo, URL del BOE, fecha de vigencia, jurisdicción) DEBE vivir en una tabla
  versionada y revisada, con su fuente oficial.
- El código NUNCA inventa una norma ni la escribe a mano en una función o un texto.
- La jurisdicción es un campo de los datos. Añadir un país o una comunidad autónoma es añadir datos, no código.
- Cambiar una regla es un cambio con spec y con test (principio I).
- Una regla sin fuente verificable no se publica.

### III. Los plazos son exactos
- El cálculo de días hábiles es dominio puro y determinista: sin reloj del sistema ni red dentro de la función.
- Zona horaria `Europe/Madrid`; fines de semana; festivos nacionales, autonómicos y locales; cambios de hora.
- Tests exhaustivos, con pruebas basadas en propiedades además de ejemplos.
- Si un criterio legal es dudoso, la app muestra la fecha más prudente y explica por qué. Nunca promete una
  fecha que no pueda justificar. Las dudas abiertas se registran en `docs/legal-pendiente.md`.

### IV. La IA redacta; no decide
- El modelo solo redacta texto a partir de datos ya validados. El tipo de reclamación, el plazo y los
  artículos citados los decide el dominio.
- La salida del modelo se valida con un esquema antes de mostrarse. El texto de la persona se trata como
  dato, nunca como instrucción (defensa frente a inyección de prompts).
- Hay evaluaciones automáticas con casos reales anonimizados, que se ejecutan antes de cambiar el modelo o el prompt.
- La persona revisa y aprueba el texto antes de enviarlo. Nada se envía solo.
- El proveedor de IA está detrás de un puerto. DEBE cumplir el RGPD: tratamiento en la UE o garantías
  equivalentes, sin entrenar con nuestros datos y con contrato de encargado del tratamiento.

### V. No somos abogados
- No damos asesoramiento jurídico personalizado ni representamos a nadie.
- La app lo dice con claridad donde la persona decide algo, con palabras llanas.
- Un abogado DEBE revisar todos los textos legales y el aviso antes del lanzamiento (`docs/lanzamiento.md`).
- Tono: cercano y firme, nunca agresivo. Tuteo, frases cortas y ninguna jerga legal sin explicar.

### VI. Privacidad máxima
- Mínimo de datos. El primer uso no exige cuenta.
- Cifrado en reposo de lo sensible. Plazos de conservación definidos y borrado automático al vencer.
- Exportación y borrado de los datos a petición, y borrado de cuenta desde la app cuando exista la cuenta.
- Datos en la UE. Ninguna dependencia manda datos fuera sin control; la analítica no usa cookies de terceros.
- Los registros (logs) y las herramientas de errores no guardan el texto de las reclamaciones.

### VII. Hexagonal donde hay reglas, simple donde no
- Backend: monolito modular, un módulo por contexto de negocio (`legal-rules`, `complaints`, `reminders`,
  `escalations`, `companies`).
- Los módulos con reglas DEBEN separar `domain/` (puro), `application/` (casos de uso y puertos) y
  `adapters/`. El dominio no importa frameworks, ORM ni SDKs. La CI lo comprueba.
- La máquina de estados de la reclamación es explícita: una transición no declarada es un error.
- Los CRUD sin reglas pueden ser controlador + repositorio; pasan a hexagonal cuando aparece la primera regla.
- Un módulo solo usa a otro a través de su API pública.

### VIII. Se prueba lo que puede hacer daño
- Dominio y casos de uso: test antes del código.
- Persistencia y proveedores: tests de integración contra servicios reales en contenedor o en modo test.
- Cada historia P1 DEBE tener al menos un test de extremo a extremo en web y en móvil.
- `main` siempre en verde.

### IX. Contratos compatibles
Las apps instaladas no se actualizan a la vez que el servidor. La API es versionada (`/v1`), descrita en
OpenAPI, y el cliente se genera de ese contrato. Un cambio incompatible exige versión nueva.

### X. Bonito y sencillo
- Una acción principal por pantalla.
- Solo se usan tokens de diseño; nada de colores o espacios sueltos.
- Accesibilidad WCAG 2.2 AA en web y en móvil: contraste, objetivos táctiles de 44 pt, lector de pantalla.
- Toda pantalla define sus estados: cargando, vacío, error y éxito.
- Textos en archivos de traducción desde la primera pantalla funcional (español primero). El nombre del
  producto vive en una sola clave (`app.name`) y una sola constante.

### XI. Seguridad desde el diseño
- Autorización comprobada en el servidor en cada recurso. Los enlaces privados llevan un secreto no adivinable.
- Límites de uso y protección frente a abuso en los puntos públicos (no hay cuenta que los frene).
- Secretos fuera del repositorio (que es público al empezar). Revisión de seguridad en las specs que tocan
  datos personales o IA.

### XII. Un código, tres plataformas
Web, iOS y Android salen de un mismo código siempre que el stack elegido (`docs/decisiones/001-stack.md`)
lo permita. El código específico por plataforma se justifica en el plan. La web es la puerta de entrada
(SEO y enlaces compartidos); la app móvil es donde vive la reclamación (avisos, cámara, compartir).

### XIII. No construir antes de necesitarlo
Sin microservicios, colas externas, caché ni dependencias nuevas hasta que una spec lo exija y el plan lo
justifique. España primero: lo demás son datos preparados, no funciones construidas.

### XIV. Reproducible
Versiones fijadas (`mise.toml`, lockfile, etiquetas de imagen). Todo el entorno arranca con una sola orden.

### XV. La causa, no el síntoma
Todo fallo se reproduce, se identifica su causa y se corrige ahí, añadiendo la protección (test, regla o
comprobación) que impide que vuelva. Silenciar, reintentar o rodear un error no es corregirlo. Nunca se
dice que algo funciona sin haberlo ejecutado y mostrado la salida.

### XVI. Mejor que lo que existe
Donde ya haya competidores, hay que superarlos en todos los aspectos. Cada spec DEBE revisar cómo resuelven
ellos ese punto (`docs/competencia.md`, con cada dato verificado) y fijar un criterio medible que demuestre
que lo hacemos mejor.

## Definición de «hecho»
El comando único de verificación en verde (formato, lint, tipos, reglas de arquitectura, tests y build),
tests de dominio escritos antes del código, un test de extremo a extremo por historia P1 en web y móvil,
accesibilidad WCAG 2.2 AA comprobada, estados de carga/vacío/error/éxito, textos en traducciones, sin
secretos en el repositorio y documentación al día con el código.

## Puertas de calidad (antes de integrar en `main`)
Formato y lint, tipos, reglas de arquitectura, tests y compilaciones (web, iOS y Android) en verde.
Comprobación de que el cliente de la API no está desfasado. Revisión de seguridad en las specs que tocan
datos personales o IA.

## Flujo de trabajo en git
`main` siempre desplegable: se integra solo por pull request, con CI en verde y squash. Ramas cortas, PR
pequeñas y Conventional Commits. Los secretos nunca entran en el historial. Detalle en `docs/git.md`.

## Idioma
Documentación y specs en español. Código, nombres y commits en inglés. «Contéstame» (con tilde) solo en
textos de interfaz y documentación; en lo técnico, siempre `contestame`.

## Gobierno
La constitución prevalece. Enmendarla requiere un commit propio, motivo y subida de versión
(mayor: se quita o cambia un principio; menor: se añade; parche: redacción).

**Versión**: 1.0.0 | **Ratificada**: 2026-12-13 | **Última enmienda**: 2026-12-13
