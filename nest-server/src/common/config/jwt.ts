export const tokenAudience = 'studynotion-browser';
export const tokenIssuer = 'studynotion-nest';
export const sessionSeconds = 24 * 60 * 60;

export function signingSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret || Buffer.byteLength(secret) < 32) {
    throw new Error('JWT_SECRET must contain at least 32 bytes of signing material');
  }
  return secret;
}
