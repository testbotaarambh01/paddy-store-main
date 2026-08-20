function ProductCard({ product }) {
  const whatsappText = encodeURIComponent(
    `Hello, I am interested in ${product.name}`
  );

  return (
    <article className="product-card">
      <div className="product-image" aria-hidden="true">
        <span>{product.shortName}</span>
      </div>

      <div className="product-content">
        <p className="product-category">{product.category}</p>
        <h3>{product.name}</h3>
        <p className="product-description">{product.description}</p>

        <div className="product-footer">
          <p className="product-price">
            Rs.{product.price}
            <span>/{product.unit}</span>
          </p>

          <a
            className="product-action"
            href={`https://wa.me/7729043226?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Enquire
          </a>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
