export default function Pricing() {
  const tiers = [
    {
      name: 'Starter',
      price: '990?',
      desc: 'Id?al pour d?marrer rapidement',
      features: [
        'Chatbot simple (FAQ/RAG)',
        '1 canal (Web ou WhatsApp)',
        '1 workflow n8n cl?',
        'D?ploiement en 1-2 semaines'
      ]
    },
    {
      name: 'Pro',
      price: '2?490?',
      desc: 'Automatisation multi?outils',
      features: [
        'Chatbot avanc? (m?moire, escalade)',
        '2-3 canaux (Web/Slack/WhatsApp)',
        '3-5 workflows n8n',
        'Monitoring & alertes'
      ],
      highlight: true
    },
    {
      name: 'Enterprise',
      price: 'Sur devis',
      desc: 'Industrialisation et scalabilit?',
      features: [
        'SLA, s?curit?, revue architecture',
        'Connecteurs sur mesure',
        'Observabilit? et SSO',
        'Accompagnement et formation'
      ]
    }
  ];

  return (
    <section className="section" id="tarifs">
      <div className="container">
        <h2>Tarifs</h2>
        <p className="sub">Des offres transparentes adapt?es ? votre maturit?.</p>
        <div className="pricing">
          {tiers.map((t) => (
            <div key={t.name} className={`price-card ${t.highlight ? 'highlight' : ''}`}>
              <div className="price">{t.price}</div>
              <h3 style={{margin:'6px 0 6px'}}>{t.name}</h3>
              <p style={{color:'var(--muted)', marginTop:0}}>{t.desc}</p>
              <ul style={{marginLeft:18}}>
                {t.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <div style={{marginTop:16}}>
                <a className="btn btn-primary" href="#contact">Obtenir une offre</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
