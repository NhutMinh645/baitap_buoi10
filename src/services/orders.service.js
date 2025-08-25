import OrderModel from '../models/order.model.js';

const OrdersService = {
  async create({ userId, foodId, amount, code, arrSubId }) {
    return OrderModel.create({ userId, foodId, amount, code, arrSubId });
  }
};

export default OrdersService;
