import './globals.css';

export const metadata = {
  metadataBase: new URL('https://agentic-3dee8dbd.vercel.app'),
  title: {
    default: 'Intelliwave ? Agence d?automatisation IA & chatbots n8n',
    template: '%s ? Intelliwave'
  },
  description:
    "Agence d'automatisation IA sp?cialis?e n8n. Chatbots sur mesure, int?grations IA, workflows automatis?s.",
  openGraph: {
    title: 'Intelliwave ? Agence d?automatisation IA & chatbots n8n',
    description:
      "Agence d'automatisation IA sp?cialis?e n8n. Chatbots sur mesure, int?grations IA, workflows automatis?s.",
    url: 'https://agentic-3dee8dbd.vercel.app',
    siteName: 'Intelliwave',
    locale: 'fr_FR',
    type: 'website'
  },
  icons: {
    icon: '/favicon.svg'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        {children}
      </body>
    </html>
  );
}
