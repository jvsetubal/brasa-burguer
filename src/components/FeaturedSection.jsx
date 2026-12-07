import { MENU_ITEMS } from '../data/menu';
import { formatBRL } from '../utils/formatters';
import './FeaturedSection.css';

export function FeaturedSection({ onAddToCart }) {
  const featuredItems = MENU_ITEMS.filter((item) => item.featured).slice(0, 3);

  return (
    <section className="section featured-section" aria-labelledby="featured-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Os favoritos da casa</span>
          <h2 id="featured-heading" className="section-title">
            Destaques da Brasa
          </h2>
          <p className="section-subtitle">
            Os três hambúrgueres mais pedidos pelos nossos clientes, preparados na hora com blend
            exclusivo.
          </p>
        </div>

        <div className="featured-grid">
          {featuredItems.map((item) => (
            <article key={item.id} className="featured-card">
              <div className="featured-image-wrap">
                <img src={item.image} alt={item.name} className="featured-image" loading="lazy" />
                {item.badge && <span className="featured-badge">{item.badge}</span>}
              </div>

              <div className="featured-body">
                <div className="featured-top">
                  <h3 className="featured-name">{item.name}</h3>
                  <span className="featured-price">{formatBRL(item.price)}</span>
                </div>
                <p className="featured-desc">{item.description}</p>
                <button
                  type="button"
                  className="btn btn-primary featured-btn"
                  onClick={() => onAddToCart(item)}
                >
                  Adicionar ao carrinho
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
