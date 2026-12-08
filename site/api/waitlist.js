import { put } from '@vercel/blob';
import { createHash } from 'node:crypto';

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'POST only' });
  }

  const body = typeof req.body === 'object' && req.body ? req.body : {};
  const email = String(body.email || '').trim().toLowerCase();
  const spend = String(body.spend || '').slice(0, 40);
  const want = String(body.want || '').slice(0, 60);
  const wantOther = want === 'other' ? String(body.want_other || '').trim().slice(0, 300) : '';

  // Honeypot: real people leave this empty. Answer ok so bots learn nothing.
  if (body.company) return res.status(200).json({ ok: true });

  if (!EMAIL.test(email) || email.length > 254) {
    return res.status(400).json({ ok: false, error: 'That email does not look right.' });
  }

  // One file per address, so signing up twice overwrites instead of duplicating.
  const id = createHash('sha256').update(email).digest('hex').slice(0, 24);
  try {
    await put(
      `waitlist/${id}.json`,
      JSON.stringify({ email, want, want_other: wantOther, spend, at: new Date().toISOString() }),
      {
        access: 'private',
        contentType: 'application/json',
        addRandomSuffix: false,
        allowOverwrite: true,
      }
    );
  } catch (err) {
    console.error('waitlist write failed', err && err.message);
    return res.status(500).json({ ok: false, error: 'Could not save that. Try again in a minute.' });
  }

  return res.status(200).json({ ok: true });
}
