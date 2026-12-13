// Proof of concept for docs/decisiones/001-stack.md. Identifiers are placeholders: nothing here is a final
// domain, bundle id or account (docs/lanzamiento.md). Override them with the environment.
const host = process.env.CONTESTAME_WEB_HOST ?? 'contestame.invalid';
const bundleId = process.env.CONTESTAME_BUNDLE_ID ?? 'app.contestame.poc';

/** @type {import('expo/config').ExpoConfig} */
module.exports = {
  name: 'Contéstame PoC',
  slug: 'contestame-poc',
  version: '0.0.1',
  scheme: 'contestame',
  orientation: 'portrait',
  userInterfaceStyle: 'automatic',
  ios: {
    bundleIdentifier: bundleId,
    associatedDomains: [`applinks:${host}`],
  },
  android: {
    package: bundleId,
    intentFilters: [
      {
        action: 'VIEW',
        autoVerify: true,
        data: [{ scheme: 'https', host, pathPrefix: '/c' }],
        category: ['BROWSABLE', 'DEFAULT'],
      },
    ],
  },
  web: { output: 'server' },
  plugins: [
    'expo-router',
    'expo-notifications',
    [
      'expo-sharing',
      {
        ios: { enabled: true, activationRule: { supportsImageWithMaxCount: 5, supportsFileWithMaxCount: 5 } },
        android: {
          enabled: true,
          singleShareMimeTypes: ['image/*', 'application/pdf'],
          multipleShareMimeTypes: ['image/*', 'application/pdf'],
        },
      },
    ],
    [
      'expo-camera',
      {
        cameraPermission: 'Contéstame usa la cámara para escanear tu factura.',
        // No microphone: it would add RECORD_AUDIO on Android and a privacy question we do not need.
        microphonePermission: false,
        recordAudioAndroid: false,
      },
    ],
  ],
  experiments: { typedRoutes: true },
};
