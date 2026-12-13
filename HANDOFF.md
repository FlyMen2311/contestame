# Handoff

- Branch: `001-fundacion` (PR #6 abierta, solo con la spec; sin fusionar)
- Spec: `specs/001-fundacion/spec.md`, aprobada por el propietario y clarificada (4 preguntas)
- Last task done: `/speckit-specify` y `/speckit-clarify`. `/speckit-plan` empezó (setup y investigación) pero **no hay plan.md**
- Next task: ejecutar `/speckit-plan` de nuevo (genera plan.md, research.md, data-model.md, contracts/, quickstart.md); después `/speckit-tasks`
- Verification command: `pnpm check` (hoy solo Biome; en verde en el último commit)
- Open problems: ver abajo
- To verify by the next agent: versiones y etiquetas antes de fijarlas

## Hallazgos de la investigación del plan (2026-12-13)

- Versiones npm: uniwind 1.14.1 (peers: react-native >=0.81, tailwindcss >=4), tailwindcss 4.3.5, @nestjs/swagger 12.1.3,
  fastify 5.12.9, @hey-api/openapi-ts 0.99.0, i18next 27.2.12, react-i18next 18.0.3, expo-localization 58.0.5.
- Docker Hub: existen `postgres:18-alpine` y `node:24-alpine` (24.24-alpine3.25). Fijar la etiqueta exacta en las tareas.
- Runners de GitHub: hay `macos-26` y `macos-15`, y `ubuntu-24.04`/`26.04`. **No verificado**: qué Xcode trae cada
  uno (el SDK 58 de Expo apunta a iOS 27 y Capacitor 9 pide Xcode 27; comprobar `runner-images` antes de elegir).
- Referencia de Cuidacola (solo lectura): `i18n/index.ts` con i18next + expo-localization, `packages/api-client` con
  `openapi-ts`, Dockerfile con `pnpm deploy` y `HEALTHCHECK`, `safe-log-url.ts` para registros.

## Decisiones pendientes para el plan

- Estilos: Uniwind/Tailwind (como Cuidacola, funciona con Expo 58 allí) o `StyleSheet` con tokens.
- Pruebas móviles end to end: Maestro frente a Detox (no investigado; Cuidacola no tiene).
- Compose: db (postgres 18), api y web; sin Mailpit, Garage ni migraciones (no hay datos todavía).
- Registros: lista permitida de campos en Fastify/pino (leer docs oficiales de serializers antes de escribir).
- Comprobación de permisos: script sobre el manifiesto y el Info.plist generados por `expo prebuild`.
- `poc/expo/README.md` lista los seis hallazgos que la spec exige convertir en pruebas.

## Reglas que no hay que olvidar

- Nunca subagentes para buscar (memoria del usuario): usar WebSearch y `curl`.
- No fusionar PR sin OK expreso del propietario. Pendiente de OK: PR #6.
- Repositorio público; commits con el correo noreply de GitHub.
