import { BadRequestException } from '@nestjs/common';

export function fields(body: unknown, ...keys: string[]): Record<string, unknown> {
  if (!body || typeof body !== 'object' || Array.isArray(body) ||
      Object.keys(body).length !== keys.length || keys.some((key) => !Object.hasOwn(body, key))) {
    throw new BadRequestException('Unexpected request fields');
  }
  return body as Record<string, unknown>;
}
