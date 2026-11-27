export default function ProductGrid({ products, onView, onAdd }) {
  if (!products.length) {
    return <p className="muted">No products match your filters.</p>;
  }

  return (
    <div className="grid">
      {products.map(product => (
        <article className="product-card" key={product.id}>
          <img src={product.image} alt={product.name} onClick={() => onView(product.id)} />
          <div className="product-body">
            <p className="muted">{product.category}</p>
            <h3>{product.name}</h3>
            <p className="price">R{product.price.toFixed(2)}</p>
            <button className="button" onClick={() => onAdd(product)}>
              Add to cart
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
