import express from 'express';
import cors from 'cors';
import restaurantsRoutes from './routes/restaurants.routes.js';
import ordersRoutes from './routes/orders.routes.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => res.json({ ok: true }));

app.use('/api/restaurants', restaurantsRoutes);
app.use('/api/orders', ordersRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'InternalServerError' });
});

export default app;
