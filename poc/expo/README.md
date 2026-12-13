# Prueba de concepto: Expo (web SSR + iOS + Android)

Apoya `docs/decisiones/001-stack.md`. **Es desechable**: se borra cuando empiece la spec 001-fundacion
(el código real irá en `apps/`). Nada aquí es definitivo: dominios, identificadores de paquete y firmas son
marcadores (`contestame.invalid`, `app.contestame.poc`, `TEAMID0000`).

## Qué contiene

| Archivo | Para qué |
| --- | --- |
| `src/app/c/[token].tsx` | Pantalla con SSR: `loader` y `generateMetadata` en el servidor; enlace `/c/<token>` |
| `src/domain/demo-deadline.ts` | Función pura de **demostración** (no es una regla legal) que corre en servidor y en móvil |
| `src/app/push.tsx` | Permiso de avisos, token nativo y aviso local |
| `src/app/+html.tsx` | Documento raíz del servidor con `lang="es"` |
| `app.config.js` | Esquema `contestame`, Universal Links, App Links, compartir PDF/imagen, cámara sin micrófono |
| `public/.well-known/*` | `apple-app-site-association` y `assetlinks.json` (con valores de relleno) |
| `server.mjs` | Servidor Node de producción (adaptador Express de `expo-server`) |
| `scripts/send-test-push.mjs` | Envía un aviso de prueba por el servicio push de Expo |

## Cómo se probó (2026-12-13, Linux/WSL, Node 24.24.0, pnpm 12.29.0)

```
pnpm install && pnpm typecheck
pnpm build && PORT=8099 pnpm serve        # web con SSR
pnpm export:native                         # bundles Hermes de iOS y Android
pnpm exec expo prebuild --no-install       # proyectos nativos para inspeccionar
pnpm dlx expo-doctor                       # 20/20
```

## Qué se demostró y qué no

| Requisito | Estado | Evidencia |
| --- | --- | --- |
| Pantalla con SSR en web | **Demostrado** | `curl` sin JavaScript devuelve `<title>`, `description`, `robots`, `lang="es"` y el contenido (también la fecha del `loader`). Navegador real: carga con el mismo título y sin errores de hidratación |
| El mismo módulo de dominio en servidor y móvil | **Demostrado** | `demo-deadline.ts` se ejecuta en el `loader` (servidor) y compila en los bundles de iOS y Android |
| Compila para iOS y Android | **Parcial** | Los bundles Hermes se generan (iOS 1200 módulos, Android 1363). **No** se compiló el binario nativo: no hay Xcode ni Android SDK en este equipo |
| Abrir la app desde un enlace | **Configurado, sin probar en dispositivo** | `prebuild` genera `associated-domains` (iOS) e `intent-filter autoVerify` (Android) y el servidor sirve ambos `.well-known` con el tipo correcto. Falta un dominio HTTPS real, el Team ID de Apple y la huella del certificado: no se pudo ver abrirse la app |
| Aviso push de prueba | **No demostrado** | Solo está escrito el código. Hace falta una cuenta de Apple Developer de pago, un proyecto de Firebase (FCM) y un dispositivo con una *development build* (Expo Go no admite push desde el SDK 53) |
| Recibir un PDF compartido desde otra app | **Configurado, sin probar** | `prebuild` genera el intent `SEND` con `application/pdf` y la extensión de compartir de iOS. La propia documentación de Expo la marca como experimental |
| Escáner de documentos | **No probado** | `expo-camera` ofrece `scanDocumentAsync` solo en dispositivo (no en simulador) |

## Hallazgos que cambian el plan

1. **`@react-native/metro-config`**: con pnpm se resuelve a 0.89.0 y React Native 0.88.2 pide 0.88.2.
   Se arregla con un `override` en `pnpm-workspace.yaml` (el mismo que ya usa Cuidacola).
2. **`.well-known` y `express.static`**: ignora carpetas que empiezan por punto. Sin `dotfiles: 'allow'`
   los enlaces universales responden 404.
3. **`apple-app-site-association`** no tiene extensión: se sirve como `application/octet-stream`.
   Hace falta una ruta propia que lo devuelva como JSON.
4. **`lang="en"`** por defecto en el HTML del servidor: incumple WCAG 3.1.1. Se corrige con `+html.tsx`.
5. **`RECORD_AUDIO`** llega con `expo-camera`: se elimina con `microphonePermission: false` y
   `recordAudioAndroid: false`.
6. **Servicio push de Expo**: está en Estados Unidos (ver ADR). El payload no debe llevar datos personales.
