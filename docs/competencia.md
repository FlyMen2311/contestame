# Competencia

Revisado el 2026-12-13 con fuentes públicas leídas hoy. Cada dato lleva su fuente; lo que no pude comprobar
va marcado **no verificado** y hay que probar la app o la web antes de usarlo en una decisión.

## Quién está

| Competidor                  | Qué hace                                                      | Qué verifiqué                                                                                                                                                                                                                                                                                                                                                                    | Fuente                                                                                                                                                                  |
| --------------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **OCU Reclamar**            | Plataforma de reclamaciones                                   | Gratis para todos los consumidores (socios o no). Envía la reclamación por correo desde la plataforma, permite seguirla en el área personal, avisa por correo y ofrece ayuda si la empresa no responde o la respuesta no satisface. Ofrece modelos y cartas. **Aviso:** una página de OCU dice que la plataforma está «cerrada temporalmente por trabajos de mejora» (sin fecha) | https://www.ocu.org/reclamar/informacion-consumidores · https://www.ocu.org/reclamar/condiciones-uso                                                                    |
| **reclamador.es**           | Reclamaciones a aerolíneas y banca, con abogados              | Modelo «no win, no fee». Comisión: 30 % en aerolíneas según un competidor (AirAdvisor, cifra interesada); 15 % + IVA en banca según un artículo antiguo de Genbeta. **Confirmar en su web**                                                                                                                                                                                      | https://www.genbeta.com/web/reclamador-es-se-expande-reclamaciones-a-la-banca · https://airadvisor.com/es/comparativa/reclamador-vs-airadvisor                          |
| **Pine AI**                 | Asistente de IA que gestiona quejas y negociaciones (EE. UU.) | Precios incoherentes entre fuentes (por tarea, porcentaje de ahorro o desde 99,9 $/mes). Reseñas mixtas en Trustpilot. **Cifra de éxito del 93 %: la afirma la propia empresa**                                                                                                                                                                                                  | https://www.19pine.ai/blog/alternative-do-not-pay-apps · https://es.trustpilot.com/review/www.19pine.ai                                                                 |
| **DoNotPay**                | «Abogado robot» (EE. UU.)                                     | Hay una queja de la FTC contra la empresa y 26 reclamaciones en BBB en tres años; planes con precio variable (49,99 $/mes en un momento)                                                                                                                                                                                                                                         | https://ftc.gov/system/files/ftc_gov/pdf/DoNotPayInc-Complaint.pdf · https://prod.bbb.org/us/va/norfolk/profile/artificial-intelligence/donotpay-1116-925387/complaints |
| **«Reclama» (app antigua)** | —                                                             | **No verificado**: no la he encontrado                                                                                                                                                                                                                                                                                                                                           |                                                                                                                                                                         |

## Lo que dijiste y no he podido comprobar

- «Ninguna calcula los plazos de la Ley 10/2025 ni escala sola»: **no verificado**. OCU ofrece ayuda
  cuando no hay respuesta; falta probarla para saber si calcula plazos o escala. Hay que usar cada
  producto con un caso real antes de fijar el criterio de la spec 005.
- OCU «sin cálculo de plazos»: **no verificado**.

## Dónde podemos ganar (hipótesis, a medir)

| Hipótesis                                                                       | Cómo se mide                                                                           | Spec     |
| ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------- |
| La persona sabe en 1 minuto qué plazo tiene la empresa y por qué (norma citada) | Tiempo hasta ver la fecha límite; % que entiende la explicación (prueba de usabilidad) | 002, 003 |
| La fecha es correcta y explicable                                               | Tests de dominio y revisión por abogado; 0 fechas sin fuente                           | 002      |
| Aviso antes de vencer y siguiente paso preparado                                | % de usuarios que vuelve al vencer el plazo                                            | 004, 005 |
| Gratis y sin cuenta para empezar                                                | Reclamaciones generadas sin registro                                                   | 003      |
| Privacidad: datos en la UE, borrado automático                                  | Auditoría de proveedores                                                               | 003, 004 |

## Dónde vamos por detrás

- Marca y confianza (OCU es una organización conocida).
- Representación y reclamación judicial (reclamador.es): nosotros **no somos abogados** (constitución, V).
- Catálogo de empresas y canales: hay que construirlo.
