import { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";

const API = "https://fakestoreapi.com";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  useEffect(() => {
    let active = true;
    async function loadProducts() {
      try {
        setLoading(true);
        setError("");
        const [productResponse, categoryResponse] = await Promise.all([
          fetch(`${API}/products`),
          fetch(`${API}/products/categories`)
        ]);
        if (!productResponse.ok || !categoryResponse.ok) throw new Error("Unable to load store data. Please try again.");
        const productData = await productResponse.json();
        const categoryData = await categoryResponse.json();
        if (active) {
          setProducts(productData);
          setCategories(categoryData);
        }
      } catch (err) {
        if (active) setError(err.message || "Something went wrong.");
      } finally {
        if (active) setLoading(false);
      }
    }
    loadProducts();
    return () => { active = false; };
  }, []);

  const visibleProducts = useMemo(() => {
    let result = products.filter(product =>
      product.title.toLowerCase().includes(search.toLowerCase())
    );
    if (category !== "all") result = result.filter(product => product.category === category);
    if (sort === "low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "high") result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [products, search, category, sort]);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">A LITTLE SOMETHING FOR EVERY DAY</p>
          <h1>Find your next<br /><span>everyday favourite.</span></h1>
          <p>Thoughtful picks, easy browsing, and a cart that keeps everything in one place.</p>
          <a href="#products" className="button button-light">Explore products <span>↘</span></a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-circle"></div><div className="art-card art-card-one">✦<small>GOOD FINDS</small></div>
          <div className="art-card art-card-two">SHOP<br />YOUR WAY</div>
        </div>
      </section>

      <section className="catalog-section" id="products">
        <div className="section-heading">
          <div><p className="eyebrow">THE COLLECTION</p><h2>Explore products</h2></div>
          <span className="result-count">{visibleProducts.length} items</span>
        </div>
        <div className="filters">
          <label className="search-field"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." aria-label="Search products" /></label>
          <select value={category} onChange={e => setCategory(e.target.value)} aria-label="Filter by category">
            <option value="all">All categories</option>
            {categories.map(item => <option key={item} value={item}>{item}</option>)}
          </select>
          <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort by price">
            <option value="default">Sort: Featured</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option>
          </select>
        </div>
        {loading && <div className="state-message"><span className="spinner"></span><h3>Finding good things...</h3><p>Loading products from the store.</p></div>}
        {!loading && error && <div className="state-message error-state"><h3>We couldn't load the products</h3><p>{error}</p><button className="button button-dark" onClick={() => window.location.reload()}>Try again</button></div>}
        {!loading && !error && visibleProducts.length === 0 && <div className="state-message"><h3>No products found</h3><p>Try another search or category.</p></div>}
        {!loading && !error && <div className="product-grid">{visibleProducts.map(product => <ProductCard key={product.id} product={product} />)}</div>}
      </section>
    </>
  );
}