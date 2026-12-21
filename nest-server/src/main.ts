import { loadEnvFile } from 'node:process';

async function bootstrap() {
  try {
    loadEnvFile();
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
  }
  if (process.env.STUDYNOTION_PROFILE === 'session-a') {
    const { startSessionA } = await import('./session-a/bootstrap');
    await startSessionA();
    return;
  }
  if (process.env.STUDYNOTION_PROFILE !== 'legacy') {
    throw new Error('Select STUDYNOTION_PROFILE=session-a or explicitly select legacy');
  }

  const { signingSecret } = await import('./common/config/jwt');
  signingSecret();
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is required for the legacy profile');
  const database = decodeURIComponent(uri.split('?')[0].split('/').at(-1) ?? '');
  if (/^studynotion_(dev|test)$/i.test(database)) {
    throw new Error('The conventional lab database is reserved for its isolated Nest profile');
  }
  const { NestFactory } = await import('@nestjs/core');
  const { AppModule } = await import('./app.module');
  const { cloudinaryConnect } = await import('./common/config/cloudinaryConnect');
  const app = await NestFactory.create(AppModule);
  app.enableCors({ origin: process.env.CLIENT_ORIGIN ?? 'http://localhost:3000' });
  if (process.env.CLOUD_NAME) cloudinaryConnect();
  await app.listen(Number(process.env.PORT ?? 5000), '127.0.0.1');
}

void bootstrap().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : 'Startup failed');
  process.exitCode = 1;
});
