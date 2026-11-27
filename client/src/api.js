const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:4002' : '');

export async function getProducts({ search = '', category = 'all', sort = 'default' } = {}) {
  const params = new URLSearchParams({ search, category, sort });
  const response = await fetch(`${API_URL}/api/products?${params}`);
  if (!response.ok) throw new Error('Could not load products');
  return response.json();
}

export async function getProduct(id) {
  const response = await fetch(`${API_URL}/api/products/${id}`);
  if (!response.ok) throw new Error('Product not found');
  return response.json();
}

export async function createOrder(order) {
  const response = await fetch(`${API_URL}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order)
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Checkout failed');
  return data;
}
