import ProductCard from "./ProductCard.jsx";
import StatusMessage from "./StatusMessage.jsx";

// Shows a grid of product cards, or a message when there is nothing to show.
export default function ProductList({ products, user, onDelete, emptyMessage }) {
  if (products.length === 0) {
    return <StatusMessage type="empty">{emptyMessage}</StatusMessage>;
  }

  return (
    <ul className="product-grid">
      {products.map((product) => (
        <li key={product._id}>
          <ProductCard
            product={product}
            canEdit={Boolean(user) && product.owner?._id === user.id}
            onDelete={onDelete}
          />
        </li>
      ))}
    </ul>
  );
}
