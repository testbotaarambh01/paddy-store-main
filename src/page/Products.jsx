import ProductCard from "../components/ProductCard";
import products from "../data/products";

function Products() {
  return (
    <main className="store-page">
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Fresh from trusted local farms</p>
          <h1>Paddy Store</h1>
          <p>
            Quality pulses and millets for everyday kitchens, packed fresh and
            available by the kilo.
          </p>
        </div>

        {/* <div className="hero-panel" aria-label="Store highlights">
          <div>
            <span>3</span>
            <p>Products</p>
          </div>
          <div>
            <span>Rs.80+</span>
            <p>Starting price</p>
          </div>
          <div>
            <span>WA</span>
            <p>Quick enquiry</p>
          </div>
        </div> */}
      </section>

      <section className="products-section" aria-labelledby="products-title">
        <div className="section-heading">
          <p className="eyebrow">Shop products</p>
          <h2 id="products-title">Our Products</h2>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Products;
