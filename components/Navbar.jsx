export default function Navbar() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#accueil" className="logo" aria-label="Intelliwave">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <path d="M3 12c0-2.4 0-3.6.47-4.53A6 6 0 0 1 7.47 3.47C8.4 3 9.6 3 12 3s3.6 0 4.53.47a6 6 0 0 1 3.99 3.99C21 8.4 21 9.6 21 12s0 3.6-.47 4.53a6 6 0 0 1-3.99 3.99C15.6 21 14.4 21 12 21s-3.6 0-4.53-.47a6 6 0 0 1-3.99-3.99C3 15.6 3 14.4 3 12Z" stroke="url(#g)" strokeWidth="1.5"/>
            <defs>
              <linearGradient id="g" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
                <stop stopColor="#6AE3FF"/><stop offset="1" stopColor="#7B5CFF"/>
              </linearGradient>
            </defs>
          </svg>
          <span>Intelliwave</span>
        </a>
        <nav className="nav-links" aria-label="Navigation principale">
          <a href="#services">Services</a>
          <a href="#process">M?thode</a>
          <a href="#tarifs">Tarifs</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
