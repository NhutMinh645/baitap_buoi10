import { prisma } from '../config/prisma.js';

const LikeModel = {
  upsert(userId, resId) {
    return prisma.likeRes.upsert({
      where: { userId_resId: { userId, resId } },
      create: { userId, resId },
      update: {}
    });
  },
  delete(userId, resId) {
    return prisma.likeRes.delete({
      where: { userId_resId: { userId, resId } }
    });
  },
  findByRestaurant(resId) {
    return prisma.likeRes.findMany({
      where: { resId },
      include: { user: { select: { userId: true, fullName: true } } },
      orderBy: { dateLike: 'desc' }
    });
  },
  findByUser(userId) {
    return prisma.likeRes.findMany({
      where: { userId },
      include: { res: { select: { resId: true, resName: true } } },
      orderBy: { dateLike: 'desc' }
    });
  }
};

export default LikeModel;
