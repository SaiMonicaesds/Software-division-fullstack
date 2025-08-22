export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p>Rs {product.price.toFixed(2)}</p>
      <small>{product.Category?.name}</small>
    </div>
  );
}
