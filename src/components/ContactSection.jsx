import { SITE_CONFIG } from '../data/siteConfig';
import './ContactSection.css';

export function ContactSection() {
  return (
    <section id="contato" className="section contact-section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Visite ou peça</span>
          <h2 id="contact-heading" className="section-title">
            Contato e Localização
          </h2>
          <p className="section-subtitle">
            Informações fictícias de demonstração comercial. Substitua pelos dados reais do seu
            estabelecimento ao publicar.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-card">
            <div className="contact-block">
              <h3 className="contact-label">Endereço (Demonstrativo)</h3>
              <p className="contact-value">{SITE_CONFIG.address.street}</p>
              <p className="contact-sub">{SITE_CONFIG.address.city}</p>
              <p className="contact-sub">{SITE_CONFIG.address.reference}</p>
            </div>

            <div className="contact-block">
              <h3 className="contact-label">Horários de Funcionamento</h3>
              <ul className="hours-list">
                {SITE_CONFIG.hours.map((item) => (
                  <li key={item.days} className="hours-item">
                    <span>{item.days}</span>
                    <strong>{item.time}</strong>
                  </li>
                ))}
              </ul>
            </div>

            <div className="contact-block">
              <h3 className="contact-label">Canais Demonstrativos</h3>
              <div className="contact-links">
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  WhatsApp: {SITE_CONFIG.whatsappDisplay}
                </a>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  Instagram: {SITE_CONFIG.instagramHandle}
                </a>
              </div>
            </div>
          </div>

          <div className="contact-map-card" aria-label="Espaço reservado para mapa de localização">
            <div className="map-placeholder">
              <div className="map-pin" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <h3 className="map-title">Mapa de Localização (Demonstrativo)</h3>
              <p className="map-desc">
                Espaço preparado para incorporação do Google Maps com o endereço real do
                restaurante.
              </p>
              <span className="map-badge">Projeto Demo • {SITE_CONFIG.studioName}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
