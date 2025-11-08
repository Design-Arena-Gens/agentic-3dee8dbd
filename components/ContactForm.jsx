"use client";
import { useState } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  async function onSubmit(e) {
    e.preventDefault();
    setStatus({ state: 'loading', message: '' });

    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Erreur inconnue');
      setStatus({ state: 'success', message: 'Merci ! Nous revenons vers vous tr?s vite.' });
      e.currentTarget.reset();
    } catch (err) {
      setStatus({ state: 'error', message: err.message || 'Une erreur est survenue.' });
    }
  }

  return (
    <form onSubmit={onSubmit} aria-label="Formulaire de contact">
      <div>
        <label htmlFor="nom">Nom</label>
        <input className="input" id="nom" name="nom" placeholder="Votre nom" required />
      </div>
      <div>
        <label htmlFor="email">Email</label>
        <input className="input" id="email" name="email" type="email" placeholder="vous@exemple.com" required />
      </div>
      <div>
        <label htmlFor="societe">Soci?t?</label>
        <input className="input" id="societe" name="societe" placeholder="Votre soci?t?" />
      </div>
      <div>
        <label htmlFor="besoin">Quel est votre besoin principal ?</label>
        <select className="input" id="besoin" name="besoin" defaultValue="Chatbot sur mesure">
          <option>Chatbot sur mesure</option>
          <option>Automatisation n8n</option>
          <option>Audit & conseil</option>
        </select>
        <div className="helper">D?crivez votre cas d?usage en quelques lignes.</div>
      </div>
      <div>
        <label htmlFor="message">Message</label>
        <textarea className="input" id="message" name="message" rows={5} placeholder="Parlez-nous de votre projet?" required />
      </div>
      <div style={{display:'flex', gap:12, alignItems:'center', flexWrap:'wrap'}}>
        <button className="btn btn-primary" type="submit" disabled={status.state==='loading'}>
          {status.state==='loading' ? 'Envoi?' : 'Envoyer'}
        </button>
        {status.message && (
          <span style={{color: status.state==='success' ? 'var(--accent)' : status.state==='error' ? 'var(--danger)' : 'var(--muted)'}}>
            {status.message}
          </span>
        )}
      </div>
    </form>
  );
}
