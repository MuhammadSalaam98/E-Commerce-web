export default function CartPanel({ open, cart, total, onClose, onChangeQuantity, onCheckout }) {
  if (!open) return null;

  return (
    <aside className="cart-panel">
      <div className="cart-header">
        <h2>Your cart</h2>
        <button className="button secondary" onClick={onClose}>Close</button>
      </div>

      {cart.length === 0 ? (
        <p className="muted">Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {cart.map(item => (
              <li key={item.id}>
                <div>
                  <strong>{item.name}</strong>
                  <p className="muted">R{item.price.toFixed(2)} each</p>
                </div>
                <div className="quantity">
                  <button onClick={() => onChangeQuantity(item.id, -1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => onChangeQuantity(item.id, 1)}>+</button>
                </div>
              </li>
            ))}
          </ul>
          <p className="cart-total">
            Total: <strong>R{total.toFixed(2)}</strong>
          </p>
          <button className="button full" onClick={onCheckout}>
            Checkout
          </button>
        </>
      )}
    </aside>
  );
}
