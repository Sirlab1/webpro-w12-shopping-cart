import { formatPrice } from '../utils/formatPrice';

export default function ProductCard({ product, quantityInCart, onAdd, onRemove }) {
  const inCart = quantityInCart > 0;

  return (
    <article className="card">
      <img
        src={product.image}
        alt={product.name}
        width="400"
        height="300"
        loading="lazy"
      />
      <div className="card-body">
        <h3>{product.name}</h3>
        <p className="desc">{product.description}</p>
        <p className="price">{formatPrice(product.price)}</p>

        <div className="actions">
          <button
            type="button"
            className="btn primary"
            onClick={() => onAdd(product)}
          >
            {inCart ? 'Add another' : 'Add to cart'}
          </button>
          {inCart && (
            <button
              type="button"
              className="btn"
              onClick={() => onRemove(product.id)}
              aria-label={`Remove ${product.name} from cart`}
            >
              Remove
            </button>
          )}
        </div>

        {inCart && <p className="in-cart">{quantityInCart} in your cart</p>}
      </div>
    </article>
  );
}
