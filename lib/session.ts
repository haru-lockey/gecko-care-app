import crypto from 'crypto';

/** APP_PASSWORD の SHA-256 ハッシュをセッショントークンとして使う */
export function getSessionToken(): string {
  const password = process.env.APP_PASSWORD ?? '';
  return crypto.createHash('sha256').update(password).digest('hex');
}
