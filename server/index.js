import express from 'express';
import cors from 'cors';
import products from './data/products.json' with { type: 'json' };

const app = express();
app.use(cors());
app.use(express.json());

let orders = [];
let nextOrderId = 1000;

app.get('/', (req, res) => {
  res.json({ status: 'Mini Shop API is running' });
});

app.get('/api/products', (req, res) => {
  const { search, category, sort } = req.query;
  let result = [...products];

  if (search) {
    const q = String(search).toLowerCase();
    result = result.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  }

  if (category && category !== 'all') {
    result = result.filter(p => p.category === category);
  }

  if (sort === 'low') result.sort((a, b) => a.price - b.price);
  if (sort === 'high') result.sort((a, b) => b.price - a.price);

  res.json(result);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

app.post('/api/orders', (req, res) => {
  const { customer, items } = req.body || {};

  if (!customer?.name || !customer?.email || !customer?.address) {
    return res.status(400).json({ error: 'Name, email and address are required.' });
  }

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Cart cannot be empty.' });
  }

  const orderItems = items.map(item => {
    const product = products.find(p => p.id === Number(item.id));
    if (!product) throw new Error('Invalid product');
    const quantity = Math.max(1, Number(item.quantity) || 1);
    return {
      id: product.id,
      name: product.name,
      price: product.price,
      quantity,
      total: product.price * quantity
    };
  });

  const total = orderItems.reduce((sum, item) => sum + item.total, 0);
  const order = {
    id: nextOrderId++,
    customer,
    items: orderItems,
    total,
    status: 'confirmed',
    createdAt: new Date().toISOString()
  };

  orders.push(order);
  res.status(201).json(order);
});

app.get('/api/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === Number(req.params.id));
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
});

const PORT = process.env.PORT || 4002;

if (!process.env.VERCEL) {
  app.listen(PORT, () => console.log(`API running on port ${PORT}`));
}

export default app;
