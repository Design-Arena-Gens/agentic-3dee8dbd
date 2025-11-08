export default function LogoCloud() {
  const tools = ['n8n', 'OpenAI', 'WhatsApp', 'Slack', 'Zendesk', 'HubSpot'];
  return (
    <section className="logos" aria-label="Outils et int?grations">
      <div className="container logo-row">
        {tools.map((t) => (
          <div key={t} className="logo-item" aria-label={t}>{t}</div>
        ))}
      </div>
    </section>
  );
}
