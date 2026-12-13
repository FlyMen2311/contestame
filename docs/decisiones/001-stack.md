# 001 — Stack

Estado: **aceptada** por el propietario con «sigue» (2026-12-13). El riesgo del push por el servicio de
Expo (ver «Consecuencias») quedó aceptado de forma implícita en ese «sigue»: se pide confirmación expresa
en la spec 004, antes de enviar ningún aviso real.

## Contexto

Contéstame necesita web (puerta de entrada: SEO y enlaces compartidos) y app iOS/Android (avisos, cámara,
compartir, enlaces que abren la app), con un solo equipo (propietario + Claude Code), datos en la UE y
RGPD (constitución, principios VI, XII y XIII). El propietario conoce Java/Spring Boot y ya mantiene
Cuidacola en TypeScript (Expo + NestJS).

Los datos de esta decisión se leyeron en fuentes oficiales el 2026-12-13 (lista al final). Las
**puntuaciones son juicio mío**; los **hechos** llevan fuente. Lo que no pude verificar está marcado
«no verificado».

## Opciones del cliente

Criterios y pesos (suman 100). Puntuación de 0 a 5. **Eliminatorios**: C1 ≥ 3 y C2 ≥ 3.

| #   | Criterio                                                                | Peso |
| --- | ----------------------------------------------------------------------- | ---- |
| C1  | Un solo código para web, iOS y Android (cliente y dominio)              | 15   |
| C2  | Web con render en servidor/estático, SEO y vistas previas al compartir  | 15   |
| C3  | Push fiable y tareas programadas                                        | 10   |
| C4  | Cámara/escaneo, compartir hacia la app, enlaces universales y App Links | 10   |
| C5  | Accesibilidad WCAG 2.2 AA en web y lectores nativos                     | 10   |
| C6  | Requisitos de tiendas y actualizaciones rápidas (OTA)                   | 5    |
| C7  | Datos en la UE, sin salidas incontroladas                               | 10   |
| C8  | Coste inicial bajo y que escale                                         | 5    |
| C9  | Claude Code lo domina (ecosistema, tipos estrictos, tests)              | 10   |
| C10 | Experiencia del propietario y reutilización de Cuidacola                | 10   |

| Candidato                                | C1  | C2  | C3  | C4  | C5  | C6  | C7  | C8  | C9  | C10 | **Total /100** | Elim.       |
| ---------------------------------------- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | -------------- | ----------- |
| **A. Expo (RN) + Expo Router + NestJS**  | 5   | 4   | 4   | 4   | 3   | 5   | 3   | 4   | 5   | 5   | **84**         | no          |
| B. Expo + Spring Boot                    | 4   | 4   | 4   | 4   | 3   | 5   | 3   | 3   | 4   | 4   | 76             | no          |
| C. Next.js + Capacitor (+ NestJS)        | 3   | 5   | 3   | 3   | 4   | 3   | 3   | 4   | 5   | 4   | 75             | no          |
| F. Nativo (Swift, Kotlin) + web aparte   | 1   | 5   | 5   | 5   | 5   | 4   | 3   | 2   | 4   | 2   | 72             | **sí (C1)** |
| E. Kotlin/Compose Multiplatform + Spring | 4   | 1   | 3   | 3   | 2   | 3   | 3   | 3   | 3   | 4   | 57             | **sí (C2)** |
| D. Flutter + NestJS                      | 4   | 1   | 3   | 3   | 2   | 3   | 3   | 4   | 3   | 2   | 54             | **sí (C2)** |

Total = suma(peso × puntuación) / 5.

### Por qué esas puntuaciones (hechos con fuente)

- **A, C2 = 4.** El render en servidor es **estable** desde Expo Router 58 («data loaders, server rendering,
  and server middleware are now stable», 2026-11-30) [1][2][3]. Se comprobó en la prueba de concepto:
  `curl` sin JavaScript devuelve título, descripción, `robots` y contenido. No es 5 porque no se puede
  mezclar render estático y de servidor en un mismo proyecto [2] y el HTML por defecto trae `lang="en"`
  (corregido en la PoC).
- **A, C1 = 5.** Un módulo de dominio en TypeScript corre en el servidor y en los bundles de iOS y
  Android (PoC). Con NestJS el mismo dominio se puede compartir también con la API.
- **A, C4 = 4.** Escáner de documentos nativo en `expo-camera` (solo dispositivo) [6]; recibir contenido
  compartido en `expo-sharing`, pero **«experimental»** y en iOS «no oficialmente soportado por Apple» [5];
  Universal Links y App Links documentados [7]. No es 5 por lo experimental.
- **A, C7 = 3.** El **servicio push de Expo está en EE. UU.** («Google Cloud Platform ... United States
  region, as this is where Expo's push notification service is hosted») [4]. **EAS Hosting** corre sobre
  Cloudflare Workers y no ofrece elegir región [8]: el enlace privado `/c/<token>` pasaría por una red
  global. Su documentación de privacidad enlaza una página sobre el Marco de Privacidad de Datos UE-EE. UU. [9]; no
  encontré un DPA ni una declaración de residencia de datos en las páginas leídas.
- **C (Capacitor), C1 = 3.** La documentación de Capacitor describe solo recursos web ya compilados
  (`webDir`); `server.url` «is not intended for use in production» [11]. El render en servidor no
  vive dentro de la app: habría dos construcciones de la web.
- **D (Flutter), C2 = 1.** Texto oficial: «application output doesn't align with what search engines
  need to properly index» y «Flutter is not suitable for static websites with text-rich flow-based
  content» [10]. No encontré soporte de SSR.
- **E (Compose Multiplatform), C2 = 1.** La web con Kotlin/Wasm figura como **Beta** en la página oficial
  de plataformas (fechada 2025-09; no encontré una más reciente) [12]; no encontré SEO ni SSR. No verificado:
  si ha pasado a estable.
- **B vs A, C10.** Spring Boot 4.2 (4.2.0, 2026-11) es una opción sólida [13], pero obliga a dos
  lenguajes, a duplicar el dominio de plazos entre cliente y servidor y a abandonar el tooling ya
  probado de Cuidacola. El OpenAPI de Spring depende de springdoc, un proyecto de la comunidad [14].

## Decisión (propuesta)

**A. Expo SDK 58 (React Native 0.88) + Expo Router (web con render en servidor) + NestJS 12 +
PostgreSQL**, en un monorepo con pnpm. Se reutiliza el tooling de Cuidacola (Biome, Vitest,
dependency-cruiser, Playwright, `pnpm check`, cliente OpenAPI generado) y sus skills (Fase 1b).

Se descarta reutilizar la parte de cuentas de Cuidacola (Better Auth): el MVP no tiene cuenta.

### Resto de capas (al menos dos opciones cada una)

| Capa                  | Elección propuesta                                                                                                 | Alternativas                                                                                                | Notas                                                                                                                                                                                                                                                                                                                                                                  |
| --------------------- | ------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Datos                 | PostgreSQL en contenedor + Drizzle (0.45.4)                                                                        | Postgres gestionado (p. ej. Scaleway)                                                                       | Gestionado: precio sin verificar del todo (la página de Scaleway dio 403 al leerla). Empezar con backups propios y simulacro de restauración, como Cuidacola                                                                                                                                                                                                           |
| Tareas y plazos       | pg-boss (12.41.0) sobre PostgreSQL                                                                                 | BullMQ (Redis); en Spring, Quartz/ShedLock                                                                  | Sin Redis (principio XIII). Los plazos se guardan como fecha y se reprograman al cambiar la regla                                                                                                                                                                                                                                                                      |
| Servidor              | NestJS 12.6.3 sobre Fastify, Node 24 LTS                                                                           | Spring Boot 4.2                                                                                             | Node 26 ya es LTS («Lithium», 2026-05) [15]; se mantiene la 24 hasta comprobar Expo con 26                                                                                                                                                                                                                                                                             |
| Correo                | **Por decidir en la spec 004**                                                                                     | Scaleway TEM, Brevo, Mailjet, Postmark                                                                      | Mailjet: «exclusively within the European Union» (página oficial, plan gratis 6000/mes). Brevo: Francia y Alemania (resultado de búsqueda, no verificado en su página). Scaleway TEM: «en la UE» (FAQ en resultado de búsqueda; precios no verificados). Postmark: región UE no encontrada                                                                             |
| Push                  | Puerto `PushSender`; adaptador inicial = servicio push de Expo con mensajes **genéricos** (sin empresa ni importe) | Envío directo a APNs/FCM con `getDevicePushTokenAsync` [4]                                                  | Riesgo aceptado, ver abajo. Apple y Google intervienen en cualquier caso                                                                                                                                                                                                                                                                                               |
| Fotos y justificantes | Almacenamiento S3 compatible en la UE; Garage en local                                                             | Hetzner Object Storage (6,49 €/mes con 1 TB, sin IVA) [16]; Scaleway (no verificado)                        | En el MVP solo se suben si la IA extrae datos de la factura                                                                                                                                                                                                                                                                                                            |
| IA                    | Puerto `ComplaintDrafter`; **proveedor por decidir en la spec 003 con las evaluaciones**                           | Mistral (`api.eu.mistral.ai`, +10 %) [17]; Claude vía Amazon Bedrock UE (incluye Madrid, `eu-south-2`) [18] | La API directa de Claude **no** ofrece inferencia solo UE (`inference_geo`: `global` o `us`) [18]: queda descartada para datos personales. Mistral: la cláusula 2.3 de su DPA autoriza entrenar («Mistral AI as Controller») «unless Customer is or has opted-out of training» [17]; hay que activar la exclusión y confirmar el _zero data retention_ (no verificado) |
| Despliegue UE         | Hetzner Cloud + Docker Compose                                                                                     | OVHcloud; Scaleway                                                                                          | Hetzner: CX23 desde 5,99 €/mes (sin IVA; «no disponible» al leerlo, comprobar) [16]. EAS Hosting descartado (sin región)                                                                                                                                                                                                                                               |
| Calidad               | Biome, Vitest, dependency-cruiser, Playwright + axe (web)                                                          | Móvil: **por decidir en la 001** (Maestro, Detox)                                                           | Cuidacola no tiene pruebas móviles: no hay referencia                                                                                                                                                                                                                                                                                                                  |

## Consecuencias y riesgos que se aceptan

1. **Push por Expo en EE. UU.** Mitigación: mensajes genéricos, sin datos personales, detrás del puerto
   `PushSender`; migrar a APNs/FCM directo es cambiar un adaptador. Aceptación implícita (2026-12-13); confirmación expresa en la 004.
2. **Compartir hacia la app es experimental** en `expo-sharing`. Plan B: pegar texto o subir archivo
   desde la app. No bloquea el MVP.
3. **Accesibilidad:** React Native Web no es HTML nativo; hay que probarla con axe y a mano (WCAG 2.2 AA).
4. **Proveedor único para el cliente (Expo).** Cada SDK trae cambios incompatibles (tres al año [19]); se
   fija la versión y se usa `expo install`.
5. **Servidor propio para la web** (sin EAS Hosting): hay que operar un contenedor Node en la UE.
6. **No probado en este equipo:** compilación nativa, push real, apertura de la app desde un enlace y
   escáner de documentos. Se necesita Xcode/Android SDK, cuentas de Apple Developer y Firebase y un
   dispositivo (detalle en `poc/expo/README.md`).
7. **TypeScript 6.0**: la 7.0 existe en npm, pero Expo 58 pide la 6 (se mantiene como en Cuidacola).

## Cuándo reconsiderarla

Si Expo cambia su política de render en servidor, si el push por Expo resulta inaceptable y el envío
directo no basta, o si el propietario prefiere Spring Boot por mantenimiento (la PoC y el dominio
puro lo hacen un cambio de servidor, no de cliente).

## Fuentes (leídas el 2026-12-13)

1. https://expo.dev/blog/expo-router-sdk-58-even-more-native
2. https://docs.expo.dev/router/web/server-rendering/
3. https://docs.expo.dev/router/web/data-loaders/
4. https://docs.expo.dev/push-notifications/sending-notifications/ y https://docs.expo.dev/push-notifications/faq/
5. https://docs.expo.dev/versions/latest/sdk/sharing/
6. https://docs.expo.dev/versions/latest/sdk/camera/
7. https://docs.expo.dev/linking/ios-universal-links/ y https://docs.expo.dev/linking/android-app-links/
8. https://docs.expo.dev/eas/hosting/introduction/ y https://expo.dev/pricing
9. https://docs.expo.dev/regulatory-compliance/data-and-privacy-protection/ y https://expo.dev/privacy
10. https://docs.flutter.dev/platform-integration/web/faq
11. https://capacitorjs.com/docs/basics/workflow y https://capacitorjs.com/docs/config
12. https://kotlinlang.org/docs/multiplatform/supported-platforms.html
13. https://endoflife.date/spring-boot
14. https://github.com/springdoc/springdoc-openapi
15. https://nodejs.org/en/about/previous-releases
16. https://www.hetzner.com/cloud y https://www.hetzner.com/storage/object-storage/
17. https://docs.mistral.ai/inference/regional-inference y https://legal.mistral.ai/terms/data-processing-addendum
18. https://platform.claude.com/docs/en/manage-claude/data-residency y https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock
19. https://expo.dev/changelog/sdk-57

Versiones comprobadas con `npm view` el 2026-12-13: expo 58.1.3, expo-router 58.1.0, next 16.5.1,
@nestjs/core 12.6.3, @capacitor/core 9.2.0, pg-boss 12.41.0, drizzle-orm 0.45.4.
