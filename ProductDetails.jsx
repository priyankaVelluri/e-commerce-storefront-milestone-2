import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function loadProduct() {
      try {
        setLoading(true);
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!response.ok) throw new Error("Product not found.");
        const data = await response.json();
        if (active) setProduct(data);
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    }
    loadProduct();
    return () => { active = false; };
  }, [id]);

  if (loading) return <div className="state-message"><span className="spinner"></span><h3>Loading product...</h3></div>;
  if (error || !product) return <div className="state-message"><h3>Product unavailable</h3><p>{error || "We couldn't find this product."}</p><Link className="button button-dark" to="/">Back to shop</Link></div>;

  return (
    <section className="details-page">
      <Link to="/" className="back-link">← Back to shop</Link>
      <div className="details-card">
        <div className="details-image"><img src={product.image} alt={product.title} /></div>
        <div className="details-copy">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.title}</h1>
          <div className="details-rating">★ {product.rating?.rate} <span>({product.rating?.count} reviews)</span></div>
          <p className="details-description">{product.description}</p>
          <p className="details-price">${product.price.toFixed(2)}</p>
          <button className="button button-dark" onClick={() => addToCart(product)}>Add to cart</button>
          <p className="shipping-note">A lovely find, ready for your cart.</p>
        </div>
      </div>
    </section>
  );
}