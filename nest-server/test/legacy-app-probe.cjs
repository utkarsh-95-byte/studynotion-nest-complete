const { Test } = require('@nestjs/testing');
const { getConnectionToken } = require('@nestjs/mongoose');
const { createConnection } = require('mongoose');
const request = require('supertest');
const { localMongoUri } = require('../dist/session-a/config');

async function main() {
  const uri = localMongoUri();
  if (!uri.startsWith('mongodb://studynotion_test:')) throw new Error('Use the isolated test database');
  const db = await createConnection(uri, { autoIndex: false, autoCreate: false, serverSelectionTimeoutMS: 5000 }).asPromise();
  let app;
  try {
    const { AppModule } = require('../dist/app.module');
    const module = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(getConnectionToken()).useValue(db).compile();
    app = module.createNestApplication({ logger: false });
    await app.listen(0, '127.0.0.1');
    const response = await request(app.getHttpServer()).get('/');
    process.stdout.write(JSON.stringify({ status: response.status, text: response.text }));
  } finally {
    try {
      await app?.close();
    } finally {
      await db.close();
    }
  }
}

main().catch((error) => {
  console.error(error.name + ': ' + error.message);
  process.exitCode = 1;
});
