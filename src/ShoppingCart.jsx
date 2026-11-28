import { useState } from 'react';
import { products } from './data/products';
import ProductCard from './components/ProductCard';
import CartPanel from './components/CartPanel';

const MAX_QTY = 99;

export default function ShoppingCart() {
  // The ONLY piece of state: an array of cart items { ...product, qty }.
  // Everything else (item count, total) is calculated from it.
  const [cart, setCart] = useState([]);

  // Add: new item -> append with qty 1; existing item -> qty + 1 (map)
  const addToCart = (product) => {
    setCart((prev) =>
      prev.some((item) => item.id === product.id)
        ? prev.map((item) =>
            item.id === product.id
              ? { ...item, qty: Math.min(MAX_QTY, item.qty + 1) }
              : item
          )
        : [...prev, { ...product, qty: 1 }]
    );
  };

  // Remove: filter creates a new array without that item
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // + / -: change qty with map; an item that reaches 0 is filtered out
  const changeQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, qty: Math.min(MAX_QTY, item.qty + delta) }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const clearCart = () => setCart([]);

  // Derived values: computed on every render, never stored in state
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="shop">
      <header className="shop-header">
        <h1>Deskside</h1>
        <p>Supplies for long study nights</p>
      </header>

      <main className="layout">
        <section aria-labelledby="products-heading">
          <h2 id="products-heading">Products</h2>
          <ul className="product-grid">
            {products.map((product) => (
              <li key={product.id}>
                <ProductCard
                  product={product}
                  quantityInCart={
                    cart.find((item) => item.id === product.id)?.qty ?? 0
                  }
                  onAdd={addToCart}
                  onRemove={removeFromCart}
                />
              </li>
            ))}
          </ul>
        </section>

        <CartPanel
          cart={cart}
          itemCount={itemCount}
          total={total}
          onChangeQty={changeQty}
          onRemove={removeFromCart}
          onClear={clearCart}
        />
      </main>
    </div>
  );
}
