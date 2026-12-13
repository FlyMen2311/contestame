# Arquitectura

Estado: stack aceptado en `docs/decisiones/001-stack.md` (2026-12-13). Lo que sigue describe lo que se
construirá; cada fila se reconcilia con el código cuando entre en una spec (la documentación dice lo que
hace el código).

## Stack

| Capa                   | Elección                                                                                | Por qué                                                                          | Descartado                                                        |
| ---------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| Apps web, iOS, Android | Expo SDK 58 (React Native 0.88) + Expo Router                                           | Un solo código; la web se renderiza en servidor (estable desde el SDK 58)        | Flutter y Compose Web (SEO); Capacitor (sin SSR dentro de la app) |
| Estilos                | Por decidir en la spec 001 (Uniwind/Tailwind como Cuidacola, o `StyleSheet` con tokens) | Se comprobará en la PoC de diseño                                                | —                                                                 |
| API                    | NestJS 12 sobre Fastify, Node 24 LTS, TypeScript 6                                      | Módulos e inyección encajan con hexagonal; el dominio se comparte con el cliente | Spring Boot 4.2                                                   |
| Contrato               | REST + OpenAPI, cliente generado                                                        | Apps antiguas siguen funcionando                                                 | tRPC                                                              |
| Datos                  | PostgreSQL + Drizzle                                                                    | SQL tipado; reglas legales como tablas versionadas                               | Prisma                                                            |
| Tareas y plazos        | pg-boss                                                                                 | Sin Redis                                                                        | BullMQ                                                            |
| Push                   | Puerto `PushSender` (adaptador inicial: servicio push de Expo)                          | Mensajes genéricos; se cambia por APNs/FCM directo si hace falta                 | —                                                                 |
| Correo                 | Puerto `Mailer`; proveedor por decidir en la spec 004                                   | Debe tratar datos en la UE                                                       | —                                                                 |
| IA                     | Puerto `ComplaintDrafter`; proveedor por decidir en la spec 003                         | RGPD, evaluaciones                                                               | API directa de Claude (sin inferencia solo UE)                    |
| Despliegue             | Hetzner + Docker Compose                                                                | Datos en la UE, coste bajo                                                       | EAS Hosting (sin elegir región)                                   |
| Calidad                | Biome, Vitest, dependency-cruiser, Playwright + axe; móvil por decidir                  | Mismo nivel que Cuidacola                                                        | —                                                                 |

## Módulos (hexagonal donde hay reglas)

```
apps/api/src/modules/<contexto>/
  domain/        reglas puras (sin reloj, sin red, sin framework)
  application/   casos de uso y puertos
  adapters/      http, base de datos, proveedores
  <contexto>.module.ts
```

| Módulo        | Responsabilidad                                                                                                                                                               |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `legal-rules` | Reglas versionadas con su fuente (norma, artículo, URL del BOE, vigencia, jurisdicción) y **calendario**: festivos nacionales, autonómicos y locales; cálculo de días hábiles |
| `complaints`  | Máquina de estados de la reclamación                                                                                                                                          |
| `reminders`   | Avisos antes de que venza el plazo (correo en web, push en móvil)                                                                                                             |
| `escalations` | Siguiente paso: consumo de la comunidad autónoma/OMIC, arbitraje de consumo o regulador del sector                                                                            |
| `companies`   | Catálogo de empresas, si están en el ámbito de la Ley 10/2025 y sus canales oficiales                                                                                         |

El dominio de plazos es TypeScript puro y se comparte con el cliente: el móvil puede mostrar la fecha sin
conexión, y el servidor la recalcula y es quien manda.

## Reclamación (máquina de estados)

```
borrador → presentada → en plazo → respondida
                          └→ vencida → escalada → cerrada
                 respondida ─────────────────────→ cerrada
```

Una transición no declarada es un error. «Presentada» guarda el número de reclamación y el justificante
que aporta la persona. La fecha límite se calcula **al presentar** y se guarda junto a la regla (y su
versión) que la produjo, para poder explicarla después.

## Reglas legales como datos

Tabla versionada `legal_rule` (esquema orientativo; el definitivo, en la spec 002):

- `jurisdiction` (p. ej. `ES`), `id`, `valid_from`, `valid_to`, `version`.
- `kind`, `deadline_amount`, `deadline_unit` (`business_days`, `calendar_days`, `hours`), `scope`.
- `source_title`, `source_article`, `source_url` (BOE), `reviewed_by`, `reviewed_on`.
- `caveat` (texto cuando el criterio es dudoso: la app muestra la fecha **más prudente** y lo explica).

Una regla sin fuente verificable no se publica. Añadir otro país es añadir filas y traducciones.

### Datos legales ya verificados (Ley 10/2025, BOE-A-2025-26698)

Lectura directa del texto consolidado el 2026-12-13 (https://www.boe.es/eli/es/l/2025/12/26/10):

- Art. 17.1: resolución en «quince días hábiles desde su presentación», salvo que la normativa sectorial
  fije otro plazo.
- Art. 17.2: continuidad del servicio (cortes o suspensión) en contratos de tracto sucesivo de servicios
  básicos: «dos horas».
- Art. 17.3: facturación o cobros indebidos: «cinco días». **El texto no dice «hábiles»**: pregunta legal abierta.
- No se puede suspender un servicio de tracto sucesivo tras la reclamación si esta se refiere al motivo de la
  suspensión, con excepciones (seguridad de personas o cosas; normativa sectorial). El artículo exacto está
  por confirmar.
- Ámbito (art. 2.1): agua, gas y electricidad; transporte de pasajeros (aéreo, ferroviario, marítimo,
  autobús); servicios postales; comunicaciones electrónicas; servicios financieros. Telecomunicaciones y
  finanzas se rigen **primero** por su normativa sectorial (la Ley 10/2025 es supletoria).
- Otras empresas (art. 2.2): solo si tienen ≥ 250 personas trabajadoras, > 50 M€ de volumen de negocios o
  > 43 M€ de balance.
- Entrada en vigor: día siguiente a su publicación (27-12-2025). Adaptación: doce meses (disposición
  transitoria única), es decir, hasta el 28-12-2026. El preámbulo habla de seis meses: incoherencia del
  propio texto, a resolver con el abogado.

Consecuencia de diseño: **`companies` debe modelar el ámbito** (sector, tamaño, normativa sectorial
preferente) y no solo una lista de canales; el plazo aplicable depende de la empresa.

## Privacidad y datos

- Sin cuenta en el primer uso: la reclamación vive tras un enlace privado con un secreto no adivinable.
- Plazos de conservación y borrado automático definidos por spec; cifrado en reposo de lo sensible;
  exportación y borrado a petición.
- Los registros no guardan el texto de las reclamaciones.
- El texto de la persona es dato, nunca instrucción para el modelo. La salida del modelo se valida con
  esquema; la persona revisa antes de enviar.

## Tiendas

Borrado de cuenta desde la app cuando exista cuenta; Sign in with Apple si se ofrece acceso social; etiquetas
de privacidad; permisos mínimos (sin micrófono; la cámara solo para escanear la factura).
