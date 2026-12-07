import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeaturedSection } from './components/FeaturedSection';
import { MenuSection } from './components/MenuSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { formatBRL } from './utils/formatters';
import './App.css';

export function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderNotes, setOrderNotes] = useState('');

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity: newQuantity } : item))
    );
  };

  const handleRemoveItem = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
    setOrderNotes('');
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalValue = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="app-shell">
      <Header cartCount={totalCount} onOpenCart={() => setIsCartOpen(true)} />

      <main>
        <Hero onOpenCart={() => setIsCartOpen(true)} />
        <FeaturedSection onAddToCart={handleAddToCart} />
        <MenuSection onAddToCart={handleAddToCart} />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />

      {totalCount > 0 && !isCartOpen && (
        <button
          type="button"
          className="floating-cart-bar"
          onClick={() => setIsCartOpen(true)}
          aria-label="Ver carrinho e finalizar pedido"
        >
          <span className="floating-cart-count">
            {totalCount} {totalCount === 1 ? 'item' : 'itens'}
          </span>
          <span className="floating-cart-label">Ver carrinho</span>
          <strong className="floating-cart-total">{formatBRL(totalValue)}</strong>
        </button>
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        notes={orderNotes}
        onNotesChange={setOrderNotes}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}

export default App;
