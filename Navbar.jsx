import { NavLink, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { itemCount } = useCart();
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link className="logo" to="/"><span className="logo-mark">P</span>PennyCart</Link>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>Shop</NavLink>
          <NavLink to="/cart" className="cart-link">Cart <span className="cart-count">{itemCount}</span></NavLink>
        </nav>
      </div>
    </header>
  );
}