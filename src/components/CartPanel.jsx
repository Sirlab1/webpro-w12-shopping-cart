import { formatPrice } from '../utils/formatPrice';

export default function CartPanel({
  cart,
  itemCount,
  total,
  onChangeQty,
  onRemove,
  onClear,
}) {
  return (
    <aside className="cart" aria-labelledby="cart-heading">
      <h2 id="cart-heading">
        Your cart <span className="count">({itemCount})</span>
      </h2>

      {cart.length === 0 ? (
        <p className="empty">
          Your cart is empty. Choose “Add to cart” on any product to start.
        </p>
      ) : (
        <>
          <ul className="cart-list">
            {cart.map((item) => (
              <li key={item.id} className="cart-item">
                <img src={item.image} alt="" width="64" height="48" />

                <div className="cart-info">
                  <p className="cart-name">{item.name}</p>
                  <p className="cart-unit">{formatPrice(item.price)} each</p>

                  <div className="qty">
                    <button
                      type="button"
                      onClick={() => onChangeQty(item.id, -1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      −
                    </button>
                    <span aria-live="polite" aria-label={`Quantity ${item.qty}`}>
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onChangeQty(item.id, 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="cart-side">
                  <p className="line-total">{formatPrice(item.price * item.qty)}</p>
                  <button
                    type="button"
                    className="link"
                    onClick={() => onRemove(item.id)}
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="total" aria-live="polite">
            <span>Total</span>
            <strong>{formatPrice(total)}</strong>
          </div>

          <button type="button" className="btn clear" onClick={onClear}>
            Clear cart
          </button>
        </>
      )}
    </aside>
  );
}
