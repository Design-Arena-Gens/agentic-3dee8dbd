import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const { nom, email, societe, besoin, message } = body || {};

    if (!nom || !email || !message) {
      return NextResponse.json({ error: 'Champs requis manquants' }, { status: 400 });
    }

    const payload = {
      nom,
      email,
      societe: societe || '',
      besoin: besoin || 'Non pr?cis?',
      message,
      source: 'intelliwave-site'
    };

    const webhook = process.env.N8N_WEBHOOK_URL;
    if (webhook) {
      try {
        await fetch(webhook, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } catch (err) {
        // On continue m?me si le webhook ?choue, mais on le signale c?t? r?ponse
        return NextResponse.json({ ok: true, warning: 'Webhook n8n indisponible' }, { status: 202 });
      }
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
