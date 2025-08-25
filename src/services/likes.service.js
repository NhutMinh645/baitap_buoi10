import LikeModel from '../models/like.model.js';

const LikesService = {
  async like(userId, resId) {
    await LikeModel.upsert(userId, resId);
    return { message: 'Liked' };
  },
  async unlike(userId, resId) {
    await LikeModel.delete(userId, resId);
    return { message: 'Unliked' };
  },
  async listByRestaurant(resId) {
    return LikeModel.findByRestaurant(resId);
  },
  async listByUser(userId) {
    return LikeModel.findByUser(userId);
  }
};

export default LikesService;
