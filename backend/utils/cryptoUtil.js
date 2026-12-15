import crypto from 'node:crypto';

/**
 * ST1 Syllabus Concept: crypto module for secure password hashing & token generation
 */

export function hashPassword(plainTextPassword) {
  if (!plainTextPassword || typeof plainTextPassword !== 'string') {
    throw new Error('Password must be a non-empty string');
  }
  // Generate a cryptographically secure 16-byte salt
  const salt = crypto.randomBytes(16).toString('hex');
  // Use scrypt key derivation function (64-byte key)
  const derivedKey = crypto.scryptSync(plainTextPassword, salt, 64);
  return `${salt}:${derivedKey.toString('hex')}`;
}

export function verifyPassword(plainTextPassword, storedHash) {
  if (!plainTextPassword || !storedHash) return false;
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;

  const [salt, key] = parts;
  const keyBuffer = Buffer.from(key, 'hex');
  const derivedKey = crypto.scryptSync(plainTextPassword, salt, 64);

  // Constant-time buffer comparison to prevent timing attacks
  if (keyBuffer.length !== derivedKey.length) return false;
  return crypto.timingSafeEqual(keyBuffer, derivedKey);
}

export function generateToken() {
  // 32 bytes of cryptographic randomness = 64-character hex token
  return crypto.randomBytes(32).toString('hex');
}

export function generateUUID() {
  return crypto.randomUUID();
}
