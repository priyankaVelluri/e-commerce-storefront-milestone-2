import { Link } from "react-router-dom";

export default function NotFound() {
  return <section className="empty-cart"><p className="eyebrow">404 ERROR</p><h1>This page wandered off.</h1><p>The page you're looking for doesn't exist.</p><Link className="button button-dark" to="/">Back to shop</Link></section>;
}