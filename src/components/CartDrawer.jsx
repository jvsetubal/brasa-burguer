import { formatBRL, buildWhatsAppUrl } from '../utils/formatters';
import './CartDrawer.css';

export function CartDrawer({
  isOpen,
  onClose,
  items,
  notes,
  onNotesChange,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) {
  if (!isOpen) return null;

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = subtotal;

  const handleCheckout = () => {
    if (items.length === 0) return;
    const url = buildWhatsAppUrl(items, total, notes);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="cart-overlay" role="dialog" aria-modal="true" aria-label="Carrinho de pedidos">
      <div className="cart-backdrop" onClick={onClose} />
      <aside className="cart-drawer">
        <div className="cart-header">
          <div>
            <h2 className="cart-title">Seu Pedido</h2>
            <p className="cart-subtitle">
              {totalItems} {totalItems === 1 ? 'item selecionado' : 'itens selecionados'}
            </p>
          </div>
          <button type="button" className="cart-close" onClick={onClose} aria-label="Fechar carrinho">
            ✕
          </button>
        </div>

        <div className="cart-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <p>Seu carrinho está vazio.</p>
              <span>Adicione hambúrgueres, combos ou acompanhamentos do cardápio.</span>
              <a href="#cardapio" className="btn btn-primary" onClick={onClose}>
                Explorar cardápio
              </a>
            </div>
          ) : (
            <>
              <ul className="cart-list">
                {items.map((item) => (
                  <li key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} className="cart-item-img" />
                    <div className="cart-item-info">
                      <div className="cart-item-top">
                        <h3 className="cart-item-name">{item.name}</h3>
                        <button
                          type="button"
                          className="cart-item-remove"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remover ${item.name}`}
                        >
                          Remover
                        </button>
                      </div>
                      <span className="cart-item-unit">{formatBRL(item.price)} cada</span>
                      <div className="cart-item-controls">
                        <div className="qty-stepper">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            aria-label={`Diminuir quantidade de ${item.name}`}
                          >
                            −
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            aria-label={`Aumentar quantidade de ${item.name}`}
                          >
                            +
                          </button>
                        </div>
                        <strong className="cart-item-total">
                          {formatBRL(item.price * item.quantity)}
                        </strong>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="cart-notes">
                <label htmlFor="order-notes" className="cart-notes-label">
                  Observações do pedido
                </label>
                <textarea
                  id="order-notes"
                  rows="3"
                  placeholder="Ex: Ponto da carne ao ponto, sem cebola, sabor do refrigerante..."
                  value={notes}
                  onChange={(e) => onNotesChange(e.target.value)}
                />
              </div>
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-footer">
            <div className="cart-summary">
              <div className="summary-row">
                <span>Subtotal ({totalItems} {totalItems === 1 ? 'item' : 'itens'})</span>
                <span>{formatBRL(subtotal)}</span>
              </div>
              <div className="summary-row summary-total">
                <span>Total</span>
                <strong>{formatBRL(total)}</strong>
              </div>
            </div>

            <button type="button" className="btn btn-primary cart-checkout-btn" onClick={handleCheckout}>
              Finalizar pedido no WhatsApp
            </button>
            <button type="button" className="cart-clear-btn" onClick={onClearCart}>
              Limpar carrinho
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
