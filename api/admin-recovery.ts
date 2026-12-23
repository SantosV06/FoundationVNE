import { neon } from '@neondatabase/serverless';

export const config = { runtime: 'edge' };

async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function generateToken(): string {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array).map(b => b.toString(16).padStart(2, '0')).join('');
}

async function sendResetEmail(email: string, token: string) {
  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.BREVO_SENDER_EMAIL || 'info@foundationvne.com';
  const senderName = process.env.BREVO_SENDER_NAME || 'Fundación Venezuela Nueva Esperanza';
  if (!apiKey) throw new Error('BREVO_API_KEY missing');

  const resetUrl = `https://foundationvne.vercel.app/?reset=${token}`;

  const body = {
    sender: { email: senderEmail, name: senderName },
    to: [{ email }],
    subject: 'Recuperación de contraseña - Admin Fundación VNE',
    htmlContent: `<p>Has solicitado restablecer tu contraseña de administrador.</p><p><a href="${resetUrl}">Restablecer contraseña</a></p><p>El enlace es válido por 1 hora.</p>`
  };

  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': apiKey, 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error(await res.text());
}

export default async function handler(request: Request) {
  const sql = neon(process.env.DATABASE_URL!);
  const url = new URL(request.url);
  const action = url.searchParams.get('action') || '';

  if (request.method === 'POST' && action === 'forgot') {
    const { username, email } = await request.json();
    if (!username || !email) return new Response(JSON.stringify({ error: 'Usuario y email requeridos' }), { status: 400 });
    const users = await sql`SELECT username FROM admin_users WHERE username = ${username} AND email = ${email}`;
    if (users.length === 0) return new Response(JSON.stringify({ success: true, message: 'Si los datos coinciden, recibirás un enlace' }), { status: 200 });
    const token = generateToken();
    const expires = new Date(Date.now() + 3600000).toISOString();
    await sql`INSERT INTO admin_password_resets (username, token, expires_at) VALUES (${username}, ${token}, ${expires})`;
    try {
      await sendResetEmail(email, token);
      return new Response(JSON.stringify({ success: true, message: 'Enlace enviado' }), { status: 200 });
    } catch (e: any) {
      return new Response(JSON.stringify({ error: e.message }), { status: 500 });
    }
  }

  if (request.method === 'POST' && action === 'reset') {
    const { token, password } = await request.json();
    if (!token || !password) return new Response(JSON.stringify({ error: 'Token y contraseña requeridos' }), { status: 400 });
    const resets = await sql`SELECT username, expires_at, used FROM admin_password_resets WHERE token = ${token}`;
    if (resets.length === 0 || resets[0].used || new Date(resets[0].expires_at) < new Date()) {
      return new Response(JSON.stringify({ error: 'Token inválido o expirado' }), { status: 400 });
    }
    const hash = await hashPassword(password);
    await sql`UPDATE admin_users SET password_hash = ${hash} WHERE username = ${resets[0].username}`;
    await sql`UPDATE admin_password_resets SET used = TRUE WHERE token = ${token}`;
    return new Response(JSON.stringify({ success: true, message: 'Contraseña actualizada' }), { status: 200 });
  }

  return new Response('Use ?action=forgot or reset', { status: 400 });
}
