import { SITE_CONFIG } from '../data/siteConfig';
import './Hero.css';

export function Hero({ onOpenCart }) {
  return (
    <section id="inicio" className="hero-section">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="hero-pill">Hamburgueria Artesanal • Na Brasa</span>
          <h1 className="hero-title">{SITE_CONFIG.slogan}</h1>
          <p className="hero-description">
            Ingredientes selecionados, preparo artesanal e combinações que transformam cada mordida
            em uma experiência.
          </p>

          <div className="hero-actions">
            <a href="#cardapio" className="btn btn-primary">
              Explorar cardápio
            </a>
            <button type="button" className="btn btn-secondary" onClick={onOpenCart}>
              Fazer pedido
            </button>
          </div>

          <div className="hero-highlights">
            <div className="highlight-item">
              <strong>100%</strong>
              <span>Blend artesanal</span>
            </div>
            <div className="highlight-divider" aria-hidden="true" />
            <div className="highlight-item">
              <strong>Brioche</strong>
              <span>Pão tostado na hora</span>
            </div>
            <div className="highlight-divider" aria-hidden="true" />
            <div className="highlight-item">
              <strong>Brasa</strong>
              <span>Fogo alto &amp; sabor real</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-frame">
            <img
              src="/images/hero-burger.jpg"
              alt="Hambúrguer artesanal duplo na brasa com cheddar derretido e bacon crocante"
              className="hero-image"
            />
            <div className="hero-floating-tag">
              <span className="tag-dot" aria-hidden="true" />
              <span>Feito na hora • Direto da brasa</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
