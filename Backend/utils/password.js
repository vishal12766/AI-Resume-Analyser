import crypto from "crypto";

// Hash a plaintext password using scrypt with a random salt.
// Stored format: "<salt>:<hash>"
export const hashPassword = (password) => {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
};

// Verify a plaintext password against a stored hash.
// Falls back to plaintext comparison for legacy accounts.
export const verifyPassword = (password, stored) => {
  if (!stored) return false;

  const [salt, hash] = stored.split(":");

  // Legacy accounts stored passwords in plaintext
  if (!salt || !hash) return stored === password;

  const candidate = crypto.scryptSync(password, salt, 64).toString("hex");
  const hashBuffer = Buffer.from(hash, "hex");
  const candidateBuffer = Buffer.from(candidate, "hex");

  if (hashBuffer.length !== candidateBuffer.length) return false;

  return crypto.timingSafeEqual(hashBuffer, candidateBuffer);
};
