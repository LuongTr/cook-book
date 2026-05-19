import { SignJWT, jwtVerify } from "jose";

const encoder = new TextEncoder();
export const sessionCookieName = "recipe-vault-session";

function getSessionSecret() {
  const secret = process.env.APP_SESSION_SECRET;
  if (!secret) {
    throw new Error("Missing required environment variable: APP_SESSION_SECRET");
  }

  return encoder.encode(secret);
}

export async function createSessionToken() {
  return new SignJWT({ unlocked: true })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(getSessionSecret());
}

export async function verifySessionToken(token?: string) {
  if (!token) {
    return false;
  }

  try {
    const result = await jwtVerify(token, getSessionSecret());
    return result.payload.unlocked === true;
  } catch {
    return false;
  }
}
