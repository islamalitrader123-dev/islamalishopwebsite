import { createHmac, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'

const COOKIE_NAME = 'voltix_admin_session'
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7 // 7 days

function getSecret(): string | null {
  return process.env.BETTER_AUTH_SECRET || process.env.ADMIN_AUTH_SECRET || null
}

function signPayload(payloadB64: string, secret: string): string {
  return createHmac('sha256', secret).update(payloadB64).digest('base64url')
}

export function createAdminSessionToken(username: string): string | null {
  const secret = getSecret()
  if (!secret) return null
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS
  const payloadB64 = Buffer.from(JSON.stringify({ sub: username, exp }), 'utf8').toString('base64url')
  const sig = signPayload(payloadB64, secret)
  return `${payloadB64}.${sig}`
}

export function verifyAdminSessionToken(token: string | undefined): { username: string } | null {
  if (!token) return null
  const secret = getSecret()
  if (!secret) return null
  const parts = token.split('.')
  if (parts.length !== 2) return null
  const [payloadB64, sig] = parts
  const expectedSig = signPayload(payloadB64, secret)
  const sigBuf = Buffer.from(sig, 'utf8')
  const expectedBuf = Buffer.from(expectedSig, 'utf8')
  if (sigBuf.length !== expectedBuf.length || !timingSafeEqual(sigBuf, expectedBuf)) {
    return null
  }
  try {
    const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as { sub?: string; exp?: number }
    if (!payload.sub || typeof payload.exp !== 'number') return null
    if (payload.exp < Math.floor(Date.now() / 1000)) return null
    return { username: payload.sub }
  } catch {
    return null
  }
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  const expectedUser = process.env.ADMIN_USERNAME
  const expectedPass = process.env.ADMIN_PASSWORD
  if (!expectedUser || !expectedPass) return false
  const userBuf = Buffer.from(username, 'utf8')
  const expUserBuf = Buffer.from(expectedUser, 'utf8')
  const passBuf = Buffer.from(password, 'utf8')
  const expPassBuf = Buffer.from(expectedPass, 'utf8')
  const userMatch = userBuf.length === expUserBuf.length && timingSafeEqual(userBuf, expUserBuf)
  const passMatch = passBuf.length === expPassBuf.length && timingSafeEqual(passBuf, expPassBuf)
  return userMatch && passMatch
}

export async function getAdminSession(): Promise<{ username: string } | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get(COOKIE_NAME)?.value
  return verifyAdminSessionToken(token)
}

export const ADMIN_SESSION_COOKIE = COOKIE_NAME
export const ADMIN_SESSION_MAX_AGE = SESSION_TTL_SECONDS
