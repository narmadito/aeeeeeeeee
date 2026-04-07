const express = require('express');
const app = express();

const PORT = 4000;

app.use(express.json());

let orders = [
  { id: 1, customer: 'გიორგი', item: 'ხაჭაპური', price: 15, status: 'Completed' },
  { id: 2, customer: 'ნინო', item: 'პიცა მარგარიტა', price: 25, status: 'Preparing' },
  { id: 3, customer: 'დათო', item: 'ცეზარი', price: 18, status: 'Pending' }
];

app.get('/api/orders', (req, res) => {
  res.json(orders);
});

app.get('/api/orders/:id', (req, res) => {
  const id = Number(req.params.id);
  const order = orders.find(o => o.id === id);

  if (!order) {
    return res.status(404).json({ error: "შეკვეთა ვერ მოიძებნა" });
  }

  res.json(order);
});

app.get('/api/orders/status/:statusName', (req, res) => {
  const status = req.params.statusName;

  const filtered = orders.filter(o => o.status === status);

  res.json(filtered);
});

app.get('/api/revenue', (req, res) => {
  const total = orders
    .filter(o => o.status === 'Completed')
    .reduce((sum, o) => sum + o.price, 0);

  res.json({ totalRevenue: total });
});

app.post('/api/orders', (req, res) => {
  const { customer, item, price } = req.body;

  if (!customer || !item || price === undefined) {
    return res.status(400).json({ error: "ყველა ველი სავალდებულოა" });
  }

  const newOrder = {
    id: orders.length ? orders[orders.length - 1].id + 1 : 1,
    customer,
    item,
    price,
    status: 'Pending'
  };

  orders.push(newOrder);

  res.status(201).json(newOrder);
});

app.put('/api/orders/:id', (req, res) => {
  const id = Number(req.params.id);
  const order = orders.find(o => o.id === id);

  if (!order) {
    return res.status(404).json({ error: "შეკვეთა ვერ მოიძებნა" });
  }

  const { customer, item, price, status } = req.body;

  if (customer !== undefined) order.customer = customer;
  if (item !== undefined) order.item = item;
  if (price !== undefined) order.price = price;
  if (status !== undefined) order.status = status;

  res.json(order);
});

app.patch('/api/orders/:id/status', (req, res) => {
  const id = Number(req.params.id);
  const order = orders.find(o => o.id === id);

  if (!order) {
    return res.status(404).json({ error: "შეკვეთა ვერ მოიძებნა" });
  }

  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ error: "სტატუსის ველი სავალდებულოა" });
  }

  order.status = status;

  res.json(order);
});

app.delete('/api/orders/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = orders.findIndex(o => o.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "შეკვეთა ვერ მოიძებნა" });
  }

  orders.splice(index, 1);

  res.json({ message: "შეკვეთა წარმატებით წაიშალა" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});