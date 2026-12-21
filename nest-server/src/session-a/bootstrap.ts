import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { join, relative, isAbsolute, sep } from 'node:path';
import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import express = require('express');
import { absoluteSetting, localOrigin } from './config';
import { SessionAModule } from './session-a.module';

export async function startSessionA() {
  const origin = localOrigin();
  const ingress = new URL(origin);
  const port = Number(ingress.port);
  const client = realpathSync(absoluteSetting('SESSION_A_CLIENT_DIR'));
  const media = realpathSync(absoluteSetting('SESSION_A_MEDIA_DIR'));
  const mediaFromClient = relative(client, media);
  if (!mediaFromClient || (mediaFromClient !== '..' && !mediaFromClient.startsWith('..' + sep) && !isAbsolute(mediaFromClient))) {
    throw new Error('Private media must be outside the React build');
  }
  const index = join(client, 'index.html');
  if (!existsSync(index)) throw new Error('Build React before starting Session A');

  const indexHtml = readFileSync(index, 'utf8').replace(/<link\b[^>]*\bhref=["']https:\/\/fonts\.(?:googleapis|gstatic)\.com[^>]*>/gi, '');
  const server = express();
  server.disable('x-powered-by');
  server.use((req, res, next) => {
    res.set({
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
      'Cross-Origin-Resource-Policy': 'same-origin',
      'Content-Security-Policy': "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; media-src 'self'; frame-ancestors 'none'; form-action 'self'; base-uri 'none'",
      'Cache-Control': 'private, no-store',
    });
    if (req.get('host') !== ingress.host) {
      res.status(421).end();
      return;
    }
    const sender = req.get('origin');
    const safe = ['GET', 'HEAD'].includes(req.method);
    if ((!safe && sender !== origin) || (sender && sender !== origin)) {
      res.status(403).json({ success: false, message: 'Origin denied' });
      return;
    }
    next();
  });
  for (const directory of ['assets', 'static']) {
    server.use('/' + directory, express.static(join(client, directory), { dotfiles: 'deny', index: false, cacheControl: false }));
  }
  const favicon = join(client, 'favicon.ico');
  if (existsSync(favicon)) server.get('/favicon.ico', (_req, res) => { res.sendFile(favicon, { cacheControl: false }); });
  server.get(['/', '/login', '/courses/:courseId', '/account/:area{/:id}', '/view-course/:courseId/*path'], (_req, res) => {
    res.type('html').send(indexHtml);
  });

  const app = await NestFactory.create(SessionAModule.configure(), new ExpressAdapter(server), {
    httpsOptions: {
      key: readFileSync(absoluteSetting('SESSION_A_TLS_KEY')),
      cert: readFileSync(absoluteSetting('SESSION_A_TLS_CERT')),
    },
    abortOnError: false,
    bodyParser: false,
  });
  server.use(express.json({ limit: '16kb' }));
  app.enableShutdownHooks();
  await app.listen(port, '127.0.0.1');
}
