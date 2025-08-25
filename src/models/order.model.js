import { prisma } from '../config/prisma.js';

const OrderModel = {
  create({ userId, foodId, amount, code, arrSubId }) {
    return prisma.order.create({
      data: {
        userId, foodId, amount, code,
        arrSubId: (arrSubId || []).join(',')
      },
      include: {
        user: { select: { userId: true, fullName: true } },
        food: { select: { foodId: true, foodName: true, price: true } }
      }
    });
  }
};

export default OrderModel;
