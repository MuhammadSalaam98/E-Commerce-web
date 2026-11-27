import { useState } from 'react';

export default function CheckoutModal({ open, onClose, onSubmit }) {
  const [customer, setCustomer] = useState({ name: '', email: '', address: '' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      await onSubmit(customer);
      setCustomer({ name: '', email: '', address: '' });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="modal" onClick={event => event.target === event.currentTarget && onClose()}>
      <form className="modal-card" onSubmit={handleSubmit}>
        <h2>Checkout</h2>
        <p className="muted">This demo creates an order through the API; no payment is processed.</p>

        <label>
          Full name
          <input
            required
            value={customer.name}
            onChange={event => setCustomer({ ...customer, name: event.target.value })}
          />
        </label>

        <label>
          Email
          <input
            type="email"
            required
            value={customer.email}
            onChange={event => setCustomer({ ...customer, email: event.target.value })}
          />
        </label>

        <label>
          Delivery address
          <input
            required
            value={customer.address}
            onChange={event => setCustomer({ ...customer, address: event.target.value })}
          />
        </label>

        {error && <p className="error">{error}</p>}

        <button className="button full" disabled={submitting}>
          {submitting ? 'Placing order…' : 'Place demo order'}
        </button>
      </form>
    </div>
  );
}
