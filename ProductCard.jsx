import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <article className="product-card">
      <Link className="product-image-wrap" to={`/product/${product.id}`} aria-label={`View ${product.title}`}>
        <img src={product.image} alt={product.title} loading="lazy" />
      </Link>
      <div className="product-card-body">
        <p className="category-label">{product.category}</p>
        <Link className="product-title" to={`/product/${product.id}`}>{product.title}</Link>
        <div className="product-meta">
          <strong>${product.price.toFixed(2)}</strong>
          <span className="rating">★ {product.rating?.rate ?? "N/A"}</span>
        </div>
        <button className="button button-dark button-full" onClick={() => addToCart(product)}>Add to cart</button>
      </div>
    </article>
  );
}