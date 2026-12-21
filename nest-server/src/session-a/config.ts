import { isAbsolute } from 'node:path';

export function localMongoUri(value = process.env.SESSION_A_MONGO_URI): string {
  if (!value || !/^mongodb:\/\/(studynotion_(?:dev|test)):[a-f0-9]{64}@127\.0\.0\.1:27028\/\1\?directConnection=true&replicaSet=studynotion$/.test(value)) {
    throw new Error('Session A requires its dedicated loopback MongoDB application account');
  }
  return value;
}

export function localOrigin(): string {
  const origin = process.env.SESSION_A_ORIGIN;
  if (!origin || !/^https:\/\/localhost:[1-9]\d{3,4}$/.test(origin) || Number(new URL(origin).port) > 65535) {
    throw new Error('SESSION_A_ORIGIN must be an HTTPS localhost origin with a port');
  }
  return origin;
}

export function absoluteSetting(key: string): string {
  const value = process.env[key];
  if (!value || !isAbsolute(value)) throw new Error(key + ' requires an absolute path');
  return value;
}
