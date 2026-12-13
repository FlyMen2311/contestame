# Roadmap de specs

Estado: aprobado por el propietario (2026-12-13). Una spec cada vez, una rama por spec.

| #   | Spec                   | Entrega                                                                                                                                     | Estado    |
| --- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| 001 | Fundación              | Monorepo, API, app (web, iOS y Android), contenedores, CI y compilaciones móviles                                                           | Pendiente |
| 002 | Reglas y plazos        | `legal-rules`: reglas como datos con fuente, calendario de festivos, cálculo de días hábiles, `companies` mínimo (ámbito de la Ley 10/2025) | Pendiente |
| 003 | Redactar reclamación   | De la descripción a una reclamación con la norma citada, sin cuenta; puerto de IA y evaluaciones                                            | Pendiente |
| 004 | Plazos y recordatorios | Fecha límite guardada, avisos por correo (web) y push (app), enlace privado para volver                                                     | Pendiente |
| 005 | Escalado               | Siguiente paso si la empresa no responde o responde mal                                                                                     | Pendiente |
| 006 | Landing y medición     | Página pública, SEO, analítica respetuosa sin cookies de terceros                                                                           | Pendiente |

Después de validar: cuenta e historial, publicación en App Store y Google Play, vigilancia de facturas y cobro.

## Qué cambio respecto a la propuesta y por qué

1. **Nueva 002 «Reglas y plazos» antes de redactar.** Los principios II, III y IV mandan que el tipo, el plazo
   y los artículos los decida el dominio y que la IA solo redacte. Sin reglas ni calendario no hay nada
   validado que dar al modelo. Además es lo más testable (dominio puro, propiedades) y lo que más riesgo legal
   concentra: conviene fijarlo primero.
2. **`companies` entra con la 002**, no más tarde: el plazo aplicable depende de la empresa (la Ley 10/2025
   solo cubre ciertos sectores y tamaños, y telecomunicaciones y finanzas se rigen antes por su norma
   sectorial). Ver `docs/arquitectura.md`.
3. **La 003 incluye las evaluaciones de la IA** y la elección del proveedor (UE, sin entrenar con nuestros
   datos, contrato de encargado).
4. **La landing (006) puede adelantarse** si hace falta empezar a medir antes: no depende del resto, pero
   sin la 003 no hay nada que probar. Las métricas (≥ 100 reclamaciones en 2 semanas, vuelta al vencer el
   plazo, disposición a pagar 3 €/mes) se instrumentan en la 004 y la 006.

## Riesgos de calendario

- La Ley 10/2025 se aplica plenamente desde el 28-12-2026; hoy es 2026-12-13. El MVP de 2-3 semanas llega
  después de esa fecha: no es un problema, pero la fecha no se puede mover.
- Un abogado debe revisar los textos antes del lanzamiento (`docs/lanzamiento.md`). Hay que reservarlo ya.
- No se puede demostrar push real, apertura desde enlaces ni compilación nativa sin cuentas de Apple
  Developer y Firebase, un dominio y dispositivos: pedirlos pronto.

## Pendientes que dependen de cuentas o decisiones externas

- Cuenta de Apple Developer (de pago) y proyecto de Firebase (FCM): push y firmas.
- Dominio y marca (`docs/lanzamiento.md`).
- Proveedor de IA y de correo (contrato de encargado del tratamiento).
- Abogado revisor.
