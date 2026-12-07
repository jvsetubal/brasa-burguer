import { useState } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menu';
import { formatBRL } from '../utils/formatters';
import './MenuSection.css';

export function MenuSection({ onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState('todos');

  const filteredItems =
    activeCategory === 'todos'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="cardapio" className="section menu-section" aria-labelledby="menu-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Cardápio Completo</span>
          <h2 id="menu-heading" className="section-title">
            Escolha seu pedido
          </h2>
          <p className="section-subtitle">
            Navegue pelas categorias abaixo, adicione os itens ao carrinho e finalize direto pelo
            WhatsApp.
          </p>
        </div>

        <div className="menu-tabs" role="tablist" aria-label="Categorias do cardápio">
          {MENU_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === category.id}
              className={`menu-tab ${activeCategory === category.id ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {filteredItems.map((item) => (
            <article key={item.id} className="menu-card">
              <div className="menu-card-image-wrap">
                <img src={item.image} alt={item.name} className="menu-card-image" loading="lazy" />
              </div>

              <div className="menu-card-body">
                <div className="menu-card-header">
                  <h3 className="menu-card-title">{item.name}</h3>
                  <span className="menu-card-price">{formatBRL(item.price)}</span>
                </div>
                <p className="menu-card-desc">{item.description}</p>
                <div className="menu-card-footer">
                  <button
                    type="button"
                    className="btn btn-secondary menu-add-btn"
                    onClick={() => onAddToCart(item)}
                  >
                    + Adicionar ao carrinho
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
