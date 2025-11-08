export default function Footer() {
  return (
    <footer className="footer">
      <div className="container" style={{display:'flex',justifyContent:'space-between',gap:12,flexWrap:'wrap'}}>
        <div>? {new Date().getFullYear()} Intelliwave ? Agence d?automatisation IA</div>
        <div style={{display:'flex', gap:12}}>
          <a href="#accueil">Accueil</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  );
}
