export default function ProductModal({ product, onClose, onAdd }) {
  if (!product) return null;

  return (
    <div className="modal" onClick={event => event.target === event.currentTarget && onClose()}>
      <div className="modal-card">
        <img src={product.image} alt={product.name} />
        <p className="muted">{product.category}</p>
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <p className="price">R{product.price.toFixed(2)}</p>
        <div className="modal-actions">
          <button className="button" onClick={() => onAdd(product)}>
            Add to cart
          </button>
          <button className="button secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
