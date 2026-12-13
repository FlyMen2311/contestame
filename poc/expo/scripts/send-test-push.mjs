// Usage: node scripts/send-test-push.mjs <ExpoPushToken[...]>
// Sends one generic message through Expo's push service (hosted in the US: keep the payload free of personal data).
const to = process.argv[2];
if (!to) throw new Error('Pass an Expo push token as the first argument');
const response = await fetch('https://exp.host/--/api/v2/push/send', {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ to, title: 'Tu plazo vence mañana', body: 'Abre Contéstame.', data: { path: '/c/demo-token' } }),
});
console.log(response.status, await response.text());
