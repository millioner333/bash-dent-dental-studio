import { CAPTCHA_TTL_MS, isCaptchaValid, type CaptchaChallenge } from "./captcha";

export { CAPTCHA_TTL_MS } from "./captcha";

type CaptchaAnswer = CaptchaChallenge & { answer: number };

function payload(challenge: Pick<CaptchaChallenge, "a" | "b" | "expiresAt">): string {
  return `${challenge.a}.${challenge.b}.${challenge.expiresAt}`;
}

async function signingKey(secret: string, usage: "sign" | "verify"): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(`bash-dent-captcha-v1:${secret}`),
    { name: "HMAC", hash: "SHA-256" },
    false,
    [usage],
  );
}

function encodeSignature(bytes: ArrayBuffer): string {
  const values = new Uint8Array(bytes);
  let binary = "";
  for (const value of values) binary += String.fromCharCode(value);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function decodeSignature(signature: string): Uint8Array<ArrayBuffer> | null {
  if (!/^[A-Za-z0-9_-]{43}$/.test(signature)) return null;
  try {
    const base64 = signature.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) {
      bytes[index] = binary.charCodeAt(index);
    }
    return bytes;
  } catch {
    return null;
  }
}

export async function createCaptchaChallenge(
  secret: string,
  now = Date.now(),
): Promise<CaptchaChallenge> {
  const random = new Uint8Array(2);
  crypto.getRandomValues(random);
  const challenge = {
    a: 1 + ((random[0] ?? 0) % 9),
    b: 1 + ((random[1] ?? 0) % 9),
    expiresAt: now + CAPTCHA_TTL_MS,
  };
  const signature = await crypto.subtle.sign(
    "HMAC",
    await signingKey(secret, "sign"),
    new TextEncoder().encode(payload(challenge)),
  );
  return { ...challenge, signature: encodeSignature(signature) };
}

export async function verifyCaptchaAnswer(
  input: CaptchaAnswer,
  secret: string,
  now = Date.now(),
): Promise<boolean> {
  if (!isCaptchaValid(input.a, input.b, input.answer)) return false;
  if (!Number.isSafeInteger(input.expiresAt) || now > input.expiresAt) return false;
  const signature = decodeSignature(input.signature);
  if (!signature) return false;
  return crypto.subtle.verify(
    "HMAC",
    await signingKey(secret, "verify"),
    signature,
    new TextEncoder().encode(payload(input)),
  );
}
