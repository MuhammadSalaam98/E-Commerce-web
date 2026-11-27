import { useEffect, useMemo, useState } from 'react';
import { getProducts, getProduct, createOrder } from './api';
import Header from './components/Header.jsx';
import Filters from './components/Filters.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import ProductModal from './components/ProductModal.jsx';
import CartPanel from './components/CartPanel.jsx';
import CheckoutModal from './components/CheckoutModal.jsx';

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('default');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('mini-shop-cart') || '[]');
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [order, setOrder] = useState(null);

  useEffect(() => {
    localStorage.setItem('mini-shop-cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    getProducts({ search, category, sort })
      .then(data => active && setProducts(data))
      .catch(() => active && setError('Could not load products. Please check that the API is running.'))
      .finally(() => active && setLoading(false));

    return () => { active = false; };
  }, [search, category, sort]);

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  );

  const cartTotal = useMemo(
    () => cart.reduce((total, item) => total + item.price * item.quantity, 0),
    [cart]
  );

  function addToCart(product) {
    setCart(current => {
      const existing = current.find(item => item.id === product.id);
      if (existing) {
        return current.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
  }

  function changeQuantity(id, change) {
    setCart(current =>
      current
        .map(item =>
          item.id === id ? { ...item, quantity: item.quantity + change } : item
        )
        .filter(item => item.quantity > 0)
    );
  }

  async function viewProduct(id) {
    try {
      setSelectedProduct(await getProduct(id));
    } catch {
      setError('Could not load product details.');
    }
  }

  async function placeOrder(customer) {
    const payload = {
      customer,
      items: cart.map(({ id, quantity }) => ({ id, quantity }))
    };
    const created = await createOrder(payload);
    setOrder(created);
    setCart([]);
    setCheckoutOpen(false);
    setCartOpen(false);
  }

  return (
    <div className="app">
      <Header
        cartCount={cartCount}
        onCartClick={() => setCartOpen(open => !open)}
      />

      <Filters
        search={search}
        category={category}
        sort={sort}
        onSearch={setSearch}
        onCategory={setCategory}
        onSort={setSort}
      />

      {error && <p className="error">{error}</p>}
      {loading && <p className="muted">Loading products…</p>}

      {!loading && !error && (
        <ProductGrid products={products} onView={viewProduct} onAdd={addToCart} />
      )}

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAdd={addToCart}
      />

      <CartPanel
        open={cartOpen}
        cart={cart}
        total={cartTotal}
        onClose={() => setCartOpen(false)}
        onChangeQuantity={changeQuantity}
        onCheckout={() => setCheckoutOpen(true)}
      />

      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        onSubmit={placeOrder}
      />

      {order && (
        <div className="order-success">
          <strong>Order #{order.id} confirmed.</strong> A confirmation email would be sent to {order.customer.email}.
        </div>
      )}
    </div>
  );
}
