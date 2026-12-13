# Lista de calidad de la especificación: Fundación

**Propósito**: validar que la spec está completa y es clara antes de clarificar y planificar
**Creada**: 2026-12-13
**Spec**: [spec.md](../spec.md)

## Calidad del contenido

- [x] Sin detalles de implementación (lenguajes, frameworks, librerías). Nota: se nombran `/v1/health`,
      `app.name`, `noindex` y `poc/expo` porque son contratos o nombres de repositorio que fijan la
      constitución y el ADR, no decisiones de implementación.
- [x] Centrada en el valor para las personas y el equipo
- [x] Comprensible para quien no es técnico (las historias se leen sin conocer el stack)
- [x] Secciones obligatorias completas

## Completitud de requisitos

- [x] No quedan marcadores [NEEDS CLARIFICATION] (las cuatro dudas se resolvieron en la sesión de
      clarificación del 2026-12-13, ver «Clarificaciones» en la spec)
- [x] Requisitos comprobables y sin ambigüedad (FR-001 a FR-020, cada uno con comprobación posible)
- [x] Criterios de éxito medibles (SC-001 a SC-010)
- [x] Criterios de éxito sin detalles de implementación
- [x] Escenarios de aceptación definidos para las seis historias
- [x] Casos límite identificados
- [x] Alcance acotado (FR-019 y «Fuera de alcance»)
- [x] Dependencias y supuestos identificados

## Preparación de la funcionalidad

- [x] Todos los requisitos funcionales tienen criterio de aceptación claro
- [x] Las historias cubren los flujos principales (arranque, web, móvil, estado, validación, limpieza)
- [x] La funcionalidad cumple los resultados medibles de los criterios de éxito
- [x] Sin detalles de implementación en la spec

## Notas

- Riesgo conocido: SC-005 y FR-014 exigen compilar iOS (requiere macOS en CI): gratis con el repositorio
  público, con coste si pasa a privado.
- La constitución pide revisar la competencia (principio XVI): se declara «no aplica» con motivo.
