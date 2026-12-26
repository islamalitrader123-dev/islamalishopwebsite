import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { NextResponse } from 'next/server'
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_MAX_AGE,
  createAdminSessionToken,
  getAdminSession,
  verifyAdminCredentials,
} from '@/lib/admin-auth'

export const runtime = 'nodejs'

export async function GET() {
  const session = await getAdminSession()
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 })
  }
  return NextResponse.json({ authenticated: true, username: session.username })
}

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Invalid credentials payload.' }, { status: 400 })
  }

  const { username, password } = body as { username?: unknown; password?: unknown }
  if (typeof username !== 'string' || typeof password !== 'string' || !username.trim() || !password) {
    return NextResponse.json({ error: 'Username and password are required.' }, { status: 400 })
  }

  if (!verifyAdminCredentials(username.trim(), password)) {
    return NextResponse.json({ error: 'Invalid username or password.' }, { status: 401 })
  }

  const token = createAdminSessionToken(username.trim())
  if (!token) {
    return NextResponse.json({ error: 'Server authentication is not configured.' }, { status: 500 })
  }

  const response = NextResponse.json({ authenticated: true, username: username.trim() })
  response.cookies.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: ADMIN_SESSION_MAX_AGE,
  })
  return response
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false })
  response.cookies.set(ADMIN_SESSION_COOKIE, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  })
  return response
}

export async function PATCH(request: Request) {
  const session = await getAdminSession()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Invalid payload.' }, { status: 400 })
  }

  const { currentPassword, newUsername, newPassword } = body as {
    currentPassword?: unknown
    newUsername?: unknown
    newPassword?: unknown
  }

  if (typeof currentPassword !== 'string' || !currentPassword) {
    return NextResponse.json({ error: 'Current password is required.' }, { status: 400 })
  }

  if (!verifyAdminCredentials(session.username, currentPassword)) {
    return NextResponse.json({ error: 'Current password is incorrect.' }, { status: 401 })
  }

  const nextUser = typeof newUsername === 'string' && newUsername.trim() ? newUsername.trim() : session.username
  const nextPass = typeof newPassword === 'string' && newPassword ? newPassword : currentPassword

  if (nextUser.length < 3 || nextPass.length < 6) {
    return NextResponse.json(
      { error: 'Username must be at least 3 characters and password at least 6 characters.' },
      { status: 400 }
    )
  }

  const envPath = path.join(process.cwd(), '.env.local')
  try {
    let envContent = await readFile(envPath, 'utf8')
    const upsert = (content: string, key: string, val: string) => {
      const escaped = val.replaceAll('"', '\\"')
      const regex = new RegExp(`^${key}=.*$`, 'm')
      return regex.test(content) ? content.replace(regex, `${key}="${escaped}"`) : `${content.trimEnd()}\n${key}="${escaped}"\n`
    }
    envContent = upsert(envContent, 'ADMIN_USERNAME', nextUser)
    envContent = upsert(envContent, 'ADMIN_PASSWORD', nextPass)
    await writeFile(envPath, envContent, 'utf8')
  } catch {
    return NextResponse.json({ error: 'Failed to save credentials to .env.local.' }, { status: 500 })
  }

  process.env.ADMIN_USERNAME = nextUser
  process.env.ADMIN_PASSWORD = nextPass

  const token = createAdminSessionToken(nextUser)
  if (!token) {
    return NextResponse.json({ error: 'Server authentication is not configured.' }, { status: 500 })
  }

  const response = NextResponse.json({ updated: true, username: nextUser })
  response.cookies.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: ADMIN_SESSION_MAX_AGE,
  })
  return response
}
