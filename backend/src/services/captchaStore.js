import crypto from "crypto";

const TTL_MS = 5 * 60 * 1000;
const challenges = new Map();

function purgeExpired(now = Date.now()) {
  for (const [id, entry] of challenges) {
    if (entry.expiresAt <= now) {
      challenges.delete(id);
    }
  }
}

export function createChallenge(answer) {
  purgeExpired();
  const id = crypto.randomUUID();
  challenges.set(id, {
    answer: String(answer || "").trim().toLowerCase(),
    expiresAt: Date.now() + TTL_MS,
  });
  return id;
}

export function consumeChallenge(id, text) {
  purgeExpired();
  const key = String(id || "").trim();
  const entry = challenges.get(key);

  if (!entry || entry.expiresAt <= Date.now()) {
    if (entry) challenges.delete(key);
    return { ok: false, message: "Captcha expired. Please try again." };
  }

  challenges.delete(key);
  const given = String(text || "").trim().toLowerCase();
  if (given !== entry.answer) {
    return { ok: false, message: "Incorrect captcha. Please try again." };
  }

  return { ok: true };
}
