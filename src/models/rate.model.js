import { prisma } from '../config/prisma.js';

const RateModel = {
  upsert(userId, resId, amount) {
    return prisma.rateRes.upsert({
      where: { userId_resId: { userId, resId } },
      update: { amount, dateRate: new Date() },
      create: { userId, resId, amount }
    });
  },
  aggregateByRestaurant(resId) {
    return prisma.rateRes.aggregate({
      where: { resId },
      _avg: { amount: true },
      _count: { _all: true }
    }).then(r => ({ avg: r._avg.amount, count: r._count._all }));
  },
  findByRestaurant(resId) {
    return prisma.rateRes.findMany({
      where: { resId },
      include: { user: { select: { userId: true, fullName: true } } },
      orderBy: { dateRate: 'desc' }
    });
  },
  findByUser(userId) {
    return prisma.rateRes.findMany({
      where: { userId },
      include: { res: { select: { resId: true, resName: true } } },
      orderBy: { dateRate: 'desc' }
    });
  }
};

export default RateModel;
