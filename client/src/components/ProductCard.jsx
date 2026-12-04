import { Link } from "react-router-dom";
import { CURRENCY, getAisle } from "../constants.js";

// One product: the item "on the shelf" + its yellow price label underneath.
export default function ProductCard({ product, canEdit, onDelete }) {
  const aisle = getAisle(product.category);
  const [whole, cents] = product.price.toFixed(2).split(".");
  const soldOut = product.stock === 0;
  const lowStock = product.stock > 0 && product.stock <= 5;

  return (
    <article className={`product-card ${soldOut ? "is-sold-out" : ""}`}>
      <div className="product-card__shelf">
        <span className="aisle-tag">
          Aisle {aisle.number} · {product.category}
        </span>
        {soldOut && <span className="sticker sticker--sold">Sold out</span>}
        {lowStock && <span className="sticker">Only {product.stock} left</span>}
        <span className="product-card__emoji" aria-hidden="true">
          {product.emoji}
        </span>
      </div>

      <div className="price-label">
        <h2 className="price-label__name">{product.name}</h2>

        <p className="price">
          <span className="sr-only">
            {CURRENCY}
            {product.price.toFixed(2)} per {product.unit}
          </span>
          <span className="price__currency" aria-hidden="true">{CURRENCY}</span>
          <span className="price__whole" aria-hidden="true">{whole}</span>
          <span className="price__cents" aria-hidden="true">{cents}</span>
          <span className="price__unit" aria-hidden="true">/ {product.unit}</span>
        </p>

        {product.description && <p className="price-label__desc">{product.description}</p>}

        <div className="price-label__footer">
          <span>
            {soldOut ? "Out of stock" : `${product.stock} in stock`} · by {product.owner?.username ?? "unknown"}
          </span>
          <span className="barcode" aria-hidden="true" />
        </div>
      </div>

      {canEdit && (
        <div className="product-card__actions">
          <Link to={`/products/${product._id}/edit`} className="btn btn--small btn--ghost">
            Edit
          </Link>
          <button type="button" className="btn btn--small btn--danger" onClick={() => onDelete(product)}>
            Delete
          </button>
        </div>
      )}
    </article>
  );
}
