# Especificación: Fundación

**Rama**: `001-fundacion` · **Creada**: 2026-12-13 · **Estado**: borrador (pendiente de clarificar y aprobar)
**Entrada**: la base técnica de Contéstame para poder construir las siguientes specs (stack aceptado en
`docs/decisiones/001-stack.md`). Sin cuenta, sin datos de negocio, sin reglas legales: eso empieza en la 002.

## Clarificaciones

### Sesión 2026-12-13

- P: ¿Debe la web poder aparecer en buscadores desde ya o llevar «no indexar» hasta el lanzamiento? → R: «no indexar» hasta el lanzamiento.
- P: ¿Cuándo compila la CI las apps de iOS y Android? → R: en cada pull request que toque la app o sus
  dependencias y en cada integración en `main`.
- P: ¿Incluye la fundación un registro de eventos del servicio y qué puede contener? → R: sí, con lista permitida
  de campos: método, ruta sin parámetros, código de respuesta, duración e identificador de petición; nunca
  cuerpos, cabeceras, direcciones IP completas ni secretos de enlaces.
- P: ¿Construye la CI las imágenes de contenedor de producción en cada PR? → R: sí, las construye, levanta el
  entorno completo y comprueba la salud del servicio y la portada; no publica nada.

## Escenarios de usuario y pruebas _(obligatorio)_

### Historia 1 — Arrancar todo con una orden (Prioridad: P1)

Como persona desarrolladora, clono el repositorio, sigo la guía de instalación y levanto todo el entorno
(base de datos, servicio y web) con una sola orden, sin pasos manuales ocultos.

**Por qué esta prioridad**: sin un entorno reproducible no se puede construir ni probar nada más
(principio XIV de la constitución).

**Prueba independiente**: desde un clon limpio, siguiendo solo `docs/instalacion.md`, el entorno queda en
marcha y las comprobaciones de salud responden bien.

**Escenarios de aceptación**:

1. **Dado** un clon limpio con las herramientas fijadas instaladas, **cuando** ejecuto la orden de arranque,
   **entonces** la base de datos, el servicio y la web quedan operativos y sanos.
2. **Dado** el entorno en marcha, **cuando** consulto el estado de salud del servicio, **entonces** responde
   «correcto» si la base de datos está disponible.
3. **Dada** una base de datos caída, **cuando** consulto el estado de salud, **entonces** responde «no
   disponible» (no «correcto»).
4. **Dado** que faltan variables de configuración obligatorias, **cuando** arranco, **entonces** el entorno
   se detiene con un mensaje que dice qué falta (no arranca a medias).

---

### Historia 2 — Ver la portada en la web (Prioridad: P1)

Como persona visitante, abro la web de Contéstame y veo la portada con el eslogan «¿No te contestan?
Contéstame.» y una explicación breve. La página llega completa desde el servidor, así que un buscador o la
vista previa de un enlace compartido ven el mismo contenido que yo, aunque no ejecuten scripts.

**Por qué esta prioridad**: la web es la puerta de entrada del producto (enlaces desde redes, búsqueda, uso
sin instalar nada).

**Prueba independiente**: pedir la portada sin ejecutar scripts y comprobar que trae el eslogan, el título,
la descripción, el idioma y los datos de vista previa; abrirla en un navegador y comprobar que no hay
errores.

**Escenarios de aceptación**:

1. **Dada** la web en marcha, **cuando** pido la portada sin ejecutar scripts, **entonces** el contenido visible
   (eslogan y explicación) está en la primera respuesta, con idioma `es`, título y descripción.
2. **Dado** un enlace a la web compartido en una red social o mensajería, **cuando** se genera la vista
   previa, **entonces** muestra el nombre del producto, el eslogan y una imagen.
3. **Dada** la portada abierta en un navegador, **cuando** se carga, **entonces** no aparecen errores de
   consola ni parpadeos entre la página del servidor y la del navegador.
4. **Dada** una dirección que no existe, **cuando** la abro, **entonces** veo una página «no encontrada»
   clara, con un camino de vuelta a la portada, y el servidor responde con el código correcto.
5. **Dada** la web antes del lanzamiento, **cuando** pido la portada, **entonces** lleva la indicación «no
   indexar», y una prueba automática falla si desaparece.

---

### Historia 3 — Ver la portada en la app de iOS y Android (Prioridad: P1)

Como persona usuaria, abro la app en mi móvil (iOS o Android) y veo la misma portada, con los mismos textos.
Si abro un enlace del sitio web, la app puede abrirse directamente en esa pantalla.

**Por qué esta prioridad**: la app es donde vivirá la reclamación (avisos, cámara, compartir); la base debe
compilar y mostrar algo real en las dos plataformas desde el principio (principio XII).

**Prueba independiente**: instalar la compilación en un simulador o dispositivo de cada plataforma y ver la
portada; abrir una dirección de ejemplo y ver que llega a la pantalla indicada.

**Escenarios de aceptación**:

1. **Dada** la app instalada en iOS o Android, **cuando** la abro, **entonces** veo la portada con el eslogan
   y la explicación, con los mismos textos que en la web.
2. **Dado** el esquema propio de la app, **cuando** abro una dirección con ese esquema, **entonces** la app
   se abre en la pantalla correspondiente.
3. **Dados** los archivos que acreditan la relación entre el sitio y la app, **cuando** el sistema operativo
   los pide, **entonces** el servidor los entrega con el tipo de contenido correcto; si los identificadores
   no están configurados, responde «no encontrado» (nunca valores de relleno).
4. **Dada** la app, **cuando** reviso los permisos que declara, **entonces** no incluye micrófono, ubicación
   ni contactos, ni ninguno que no esté en la lista aprobada.

---

### Historia 4 — Ver el estado del servicio (Prioridad: P2)

Como persona visitante o del equipo, abro «Estado del servicio» (web o app) y veo si el servicio responde:
cargando, operativo o con problemas. Es la primera pantalla que habla con el servicio y fija el patrón de
estados que seguirán las demás.

**Por qué esta prioridad**: demuestra el camino cliente → servicio de punta a punta y los estados exigidos
a toda pantalla (principio X), sin inventar funcionalidad de negocio.

**Prueba independiente**: con el servicio en marcha, apagado o lento, comprobar que cada situación se
muestra con el estado correcto y un texto comprensible.

**Escenarios de aceptación**:

1. **Dada** la pantalla recién abierta, **cuando** espera la respuesta, **entonces** muestra «cargando» y se
   anuncia a los lectores de pantalla.
2. **Dado** el servicio sano, **cuando** responde, **entonces** muestra «operativo» (éxito).
3. **Dado** el servicio caído o sin conexión, **cuando** no responde, **entonces** muestra un error claro con
   la opción de reintentar.
4. **Dado** un servicio que responde sin detalle, **cuando** llega la respuesta, **entonces** muestra el
   estado «vacío» definido para la pantalla (o la spec declara que no aplica).

---

### Historia 5 — Cada cambio se valida solo (Prioridad: P2)

Como equipo, cada cambio pasa automáticamente por las mismas comprobaciones antes de entrar en `main`: un
único comando de verificación, las reglas de arquitectura, la comprobación de que el cliente de la API no
está desfasado y las compilaciones de iOS y Android.

**Por qué esta prioridad**: protege la calidad desde la primera línea (principios VII, VIII y XV) y evita
deuda que luego es cara de arreglar.

**Prueba independiente**: introducir a propósito cada tipo de fallo y comprobar que la integración se bloquea.

**Escenarios de aceptación**:

1. **Dado** un cambio correcto, **cuando** abro la pull request, **entonces** el comando único y la CI pasan en verde.
2. **Dado** un cambio donde el dominio importa un framework, **cuando** se verifica, **entonces** falla por la
   regla de arquitectura, con el motivo.
3. **Dado** un cambio que modifica el contrato del servicio sin regenerar el cliente, **cuando** se verifica,
   **entonces** falla por cliente desfasado.
4. **Dado** un cambio que rompe la compilación de iOS o de Android, **cuando** se verifica, **entonces**
   falla indicando la plataforma.
5. **Dada** una aplicación que pide un permiso fuera de la lista aprobada, **cuando** se verifica, **entonces** falla.
6. **Dado** un cambio que rompe el empaquetado de producción, **cuando** la CI construye y arranca el entorno
   con las imágenes, **entonces** falla antes de poder fusionar.
7. **Dada** una petición que lleva un secreto en la dirección, **cuando** se revisan los registros, **entonces**
   el secreto no aparece.

---

### Historia 6 — El repositorio queda limpio (Prioridad: P3)

Como equipo, al terminar no queda la prueba de concepto (`poc/expo`), y cada hallazgo que descubrió tiene una
protección permanente, de modo que no pueda volver a ocurrir.

**Por qué esta prioridad**: el principio XV exige corregir la causa y dejar la protección; una PoC olvidada
confunde a quien llegue después.

**Prueba independiente**: la carpeta de la PoC no existe y existe una prueba o comprobación por cada hallazgo.

**Escenarios de aceptación**:

1. **Dado** el repositorio terminado, **cuando** busco la PoC, **entonces** no existe.
2. **Dados** los seis hallazgos de `poc/expo/README.md`, **cuando** reviso las pruebas, **entonces** cada uno
   tiene una protección automática: dependencias móviles alineadas sin avisos; el archivo de Apple se sirve
   como JSON; las carpetas que empiezan por punto se sirven; el idioma del documento no es inglés; no hay
   permiso de micrófono; y una regla impide que un aviso push lleve datos personales cuando exista el envío.

---

### Casos límite

- **Servicio caído con la web viva**: la portada sigue funcionando (no depende del servicio); solo «Estado
  del servicio» muestra el error.
- **Sin JavaScript** (buscadores, vistas previas): la portada trae todo el contenido.
- **Conexión lenta o sin conexión en la app**: la portada se ve; «Estado del servicio» muestra el error
  con reintento, sin quedarse cargando indefinidamente.
- **Modo oscuro, texto grande y «reducir movimiento»**: la portada sigue siendo legible y respeta los ajustes.
- **Variables obligatorias ausentes**: el arranque falla pronto y con un mensaje claro.
- **Archivos de enlaces sin identificadores configurados**: «no encontrado», nunca valores de relleno.
- **Nombre del producto con tilde**: aparece en los textos, y nunca en identificadores, rutas ni variables.
- **Otro país en el futuro**: el idioma y la jurisdicción son datos; esta spec solo entrega el español.

## Requisitos _(obligatorio)_

### Requisitos funcionales

- **FR-001**: Una sola orden DEBE levantar la base de datos, el servicio y la web con comprobaciones de salud, y
  DEBE detenerse con un mensaje claro si falta configuración obligatoria.
- **FR-002**: El servicio DEBE exponer un estado de salud versionado (`/v1/health`) que responde correcto con
  la base de datos disponible y «no disponible» si no lo está.
- **FR-003**: La web DEBE servir la portada con el contenido completo en la primera respuesta, con idioma
  `es`, título, descripción y datos de vista previa al compartir.
  Mientras no haya lanzamiento DEBE llevar la indicación «no indexar» (en la página y en el archivo para
  buscadores); activar la indexación es un cambio explícito con spec, y una prueba automática vigila el estado.
- **FR-004**: La app de iOS y la de Android DEBEN mostrar la misma portada con los mismos textos.
- **FR-005**: Todos los textos visibles DEBEN estar en archivos de traducción (español), y el nombre del
  producto DEBE vivir en una sola clave (`app.name`) y una sola constante.
- **FR-006**: Ningún identificador, ruta, URL ni variable de entorno DEBE contener la «é»; una comprobación
  automática lo vigila.
- **FR-007**: Existirá una pantalla «Estado del servicio» con los estados cargando, éxito y error, y el estado
  vacío definido o declarado como no aplicable; toda pantalla futura DEBE documentar sus cuatro estados.
- **FR-008**: La web y la app DEBEN cumplir WCAG 2.2 AA: contraste, foco visible, objetivos táctiles de al
  menos 44 pt, etiquetas para lectores de pantalla, idioma del documento, respeto de «reducir movimiento».
  Hay comprobación automática en web y una lista de revisión manual en móvil.
- **FR-009**: La app DEBE tener un esquema propio y abrir pantallas desde él; el servidor DEBE servir los
  archivos de relación sitio-app con el tipo de contenido correcto (incluido el que no tiene extensión) y
  las carpetas que empiezan por punto; sin identificadores configurados responde «no encontrado».
- **FR-010**: Los dominios, identificadores de paquete y firmas NO DEBEN estar en el código: se leen de la
  configuración, con marcadores obviamente no válidos por defecto.
- **FR-011**: Las apps DEBEN declarar solo los permisos de una lista aprobada (sin micrófono, ubicación ni
  contactos); un permiso nuevo exige cambiar la lista en una spec.
- **FR-012**: Un único comando de verificación DEBE ejecutar formato, lint, tipos, reglas de arquitectura,
  tests y build, y la CI DEBE ejecutarlo en cada pull request.
- **FR-013**: La CI DEBE comprobar que el cliente del servicio generado coincide con el contrato actual.
- **FR-014**: La CI DEBE compilar las apps de iOS y Android (compilaciones de verificación, sin firma de tienda)
  en cada pull request que toque la app o sus dependencias y en cada integración en `main`.
- **FR-015**: Las reglas de arquitectura hexagonal (dominio puro; aplicación solo usa dominio; sin ciclos)
  DEBEN comprobarse en la CI con una prueba que demuestra que detectan una violación.
- **FR-016**: Se DEBE eliminar `poc/expo` y dejar una comprobación automática por cada hallazgo que descubrió.
- **FR-017**: La documentación (`docs/instalacion.md`, `docs/arquitectura.md`, `CLAUDE.md`) DEBE decir lo que
  hace el código, incluida la elección de estilos que hoy figura «por decidir».
- **FR-018**: El servicio DEBE registrar sus peticiones solo con una lista permitida de campos (método, ruta sin
  parámetros, código de respuesta, duración, identificador de petición); NO DEBE registrar cuerpos, cabeceras,
  direcciones IP completas ni secretos de enlaces, y una prueba automática lo comprueba.
- **FR-020**: La CI DEBE construir las imágenes de contenedor de producción del servicio y de la web, levantar el
  entorno completo con ellas y comprobar que el servicio está sano y que la portada responde; no publica
  ninguna imagen.
- **FR-019**: No DEBE haber cuentas, datos de negocio, reglas legales, IA, analítica ni avisos reales
  (push o correo) en esta spec.

### Entidades clave

No hay datos de negocio. La única información que se maneja es el estado de salud del servicio (operativo o
no) y la configuración del entorno.

## Competencia (principio XVI)

No aplica a una base técnica: no hay funcionalidad frente a competidores. Los criterios medibles de la
portada (contenido sin scripts y accesibilidad) están en SC-002 y SC-003; la comparación con OCU Reclamar y
el resto empieza en la 002 (`docs/competencia.md`).

## Criterios de éxito _(obligatorio)_

### Resultados medibles

- **SC-001**: Desde un clon limpio, una persona desarrolladora deja el entorno en marcha en menos de 10
  minutos siguiendo solo la guía de instalación.
- **SC-002**: El 100 % del contenido visible de la portada está en la primera respuesta de la web, comprobado
  sin ejecutar scripts.
- **SC-003**: 0 incumplimientos automáticos de WCAG 2.2 AA en la portada y en «Estado del servicio» (web), y la
  lista manual de móvil completa y en verde en iOS y Android.
- **SC-004**: Un único comando termina en verde en un clon limpio y la CI hace lo mismo en cada pull request.
- **SC-005**: Cada uno de estos cuatro fallos provocados a propósito bloquea la integración: violación de
  arquitectura, cliente desfasado, compilación rota de iOS o de Android, y permiso fuera de la lista.
- **SC-006**: Cambiar el nombre del producto exige editar un solo lugar y se refleja en web, app y datos de
  vista previa.
- **SC-007**: 0 permisos declarados fuera de la lista aprobada en iOS y Android.
- **SC-008**: La PoC no existe y cada uno de sus seis hallazgos tiene una comprobación automática.
- **SC-009**: Una petición que lleva un secreto en la dirección no deja ese secreto en ningún registro (0
  apariciones, comprobado automáticamente).
- **SC-010**: En cada pull request, el entorno completo arranca desde las imágenes de producción y responde bien
  (servicio sano y portada servida) antes de poder fusionar.

## Supuestos

- **Indexación** (decidido en la clarificación): «no indexar» hasta el lanzamiento (la marca aún no está
  comprobada ni registrada, `docs/lanzamiento.md`). «Visible para buscadores» significa que el contenido está
  en la primera respuesta.
- **Compilaciones nativas** (decidido en la clarificación): sin firma de tienda, así que no requieren cuentas de
  Apple Developer ni de Firebase. Las máquinas macOS son gratis con el repositorio público y tienen coste si
  pasa a privado: hay que revisar el gasto en ese momento.
- Solo español en esta spec; el idioma y la jurisdicción quedan como datos para otros países (principio II).
- La portada no tiene acción principal propia (es informativa): la acción de reclamar llega con la spec 003.
  Se enlaza «Estado del servicio» como acción secundaria.
- No hay analítica ni cookies en esta spec; la analítica respetuosa llega con la 006.
- El enfoque de estilos se decide en el plan y se documenta; esta spec solo exige tokens de diseño en lugar
  de valores sueltos.
- Fuera de alcance: cuentas, reglas legales, calendario, IA, avisos reales, almacenamiento de archivos,
  correo, despliegue en producción y publicación en tiendas.
- Dependencias: ninguna cuenta externa (Apple Developer, Firebase, dominio) para esta spec; quedan para la
  004 y el lanzamiento.
