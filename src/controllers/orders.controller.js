import OrdersService from '../services/orders.service.js';

const OrdersController = {
  async create(req, res, next) {
    try {
      const { userId, foodId, amount, code, arrSubId } = req.body || {};
      if (!userId || !foodId || !amount || !code) {
        return res.status(400).json({ error: 'Thiếu userId/foodId/amount/code' });
      }
      const payload = {
        userId: Number(userId),
        foodId: Number(foodId),
        amount: Number(amount),
        code: String(code),
        arrSubId: Array.isArray(arrSubId) ? arrSubId.map(Number) : []
      };
      const order = await OrdersService.create(payload);
      res.status(201).json(order);
    } catch (e) { next(e); }
  }
};

export default OrdersController;
