// Production web server: Expo Router renders every page on the server (docs.expo.dev/router/web/server-rendering).
import path from 'node:path';
import { createRequestHandler } from 'expo-server/adapter/express';
import express from 'express';

const root = process.cwd();
const port = Number(process.env.PORT ?? 8080);
const app = express();
app.disable('x-powered-by');
app.get('/healthz', (_request, response) => response.type('text/plain').send('ok'));
// The Apple file has no extension, so static serving would label it application/octet-stream.
app.get('/.well-known/apple-app-site-association', (_request, response) => {
  response
    .type('application/json')
    .sendFile(path.join(root, 'dist/client/.well-known/apple-app-site-association'), { dotfiles: 'allow' });
});
// dotfiles: 'allow' is what lets `/.well-known/*` (universal links, App Links) be served.
app.use(express.static(path.join(root, 'dist/client'), { dotfiles: 'allow' }));
app.use(createRequestHandler({ build: path.join(root, 'dist/server') }));
app.listen(port, () => console.log(`web on http://localhost:${port}`));
