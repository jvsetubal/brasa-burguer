import { SITE_CONFIG } from '../data/siteConfig';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#inicio" className="brand-logo">
            <span className="brand-text">
              BRASA <strong>BURGER</strong>
            </span>
          </a>
          <p className="footer-tagline">{SITE_CONFIG.slogan}</p>
        </div>

        <nav className="footer-nav" aria-label="Links do rodapé">
          <a href="#inicio">Início</a>
          <a href="#cardapio">Cardápio</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>
        </nav>

        <div className="footer-contact">
          <span>{SITE_CONFIG.whatsappDisplay}</span>
          <span>{SITE_CONFIG.instagramHandle}</span>
          <span>{SITE_CONFIG.address.city}</span>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {year} {SITE_CONFIG.brandName}. Todos os direitos reservados.</p>
        <p className="footer-demo-note">
          Projeto demonstrativo desenvolvido por <strong>{SITE_CONFIG.studioName}</strong>.
        </p>
      </div>
    </footer>
  );
}
