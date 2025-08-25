import RateModel from '../models/rate.model.js';

const RatesService = {
  async rate(userId, resId, amount) {
    const row = await RateModel.upsert(userId, resId, amount);
    const agg = await RateModel.aggregateByRestaurant(resId);
    return { message: 'Rated', data: row, average: agg.avg, total: agg.count };
  },
  async listByRestaurant(resId) {
    return RateModel.findByRestaurant(resId);
  },
  async listByUser(userId) {
    return RateModel.findByUser(userId);
  }
};

export default RatesService;
