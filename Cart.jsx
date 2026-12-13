import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, increase, decrease, remove, total, clearCart } = useCart();

  if (cart.length === 0) {
    return <section className="empty-cart"><div className="empty-cart-icon">♡</div><p className="eyebrow">YOUR BAG</p><h1>Your cart is taking a little break.</h1><p>When you find something you love, it will show up here.</p><Link className="button button-dark" to="/">Continue shopping</Link></section>;
  }

  return (
    <section className="cart-page">
      <div className="section-heading"><div><p className="eyebrow">YOUR BAG</p><h1>Shopping cart</h1></div><button className="text-button" onClick={clearCart}>Clear cart</button></div>
      <div className="cart-layout">
        <div className="cart-items">
          {cart.map(item => (
            <article className="cart-item" key={item.id}>
              <div className="cart-thumb"><img src={item.image} alt={item.title} /></div>
              <div className="cart-item-info"><h3>{item.title}</h3><p>${item.price.toFixed(2)} each</p><button className="text-button remove-button" onClick={() => remove(item.id)}>Remove</button></div>
              <div className="quantity-control"><button onClick={() => decrease(item.id)} aria-label="Decrease quantity">−</button><span>{item.quantity}</span><button onClick={() => increase(item.id)} aria-label="Increase quantity">＋</button></div>
              <strong className="line-total">${(item.price * item.quantity).toFixed(2)}</strong>
            </article>
          ))}
        </div>
        <aside className="order-summary"><p className="eyebrow">ORDER SUMMARY</p><div className="summary-line"><span>Items</span><span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span></div><div className="summary-line"><span>Delivery</span><span>Free</span></div><div className="summary-total"><span>Total</span><strong>${total.toFixed(2)}</strong></div><button className="button button-dark button-full" onClick={() => window.alert("Demo checkout: your cart is ready!")}>Continue to checkout</button><Link to="/" className="continue-link">Continue shopping</Link></aside>
      </div>
    </section>
  );
}