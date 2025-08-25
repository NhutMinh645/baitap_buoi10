import RatesService from '../services/rates.service.js';

const RatesController = {
  async rate(req, res, next) {
    try {
      const resId = Number(req.params.resId);
      const userId = Number(req.body.userId);
      const amount = Number(req.body.amount);
      if (!userId || isNaN(resId) || !Number.isInteger(amount) || amount < 1 || amount > 5) {
        return res.status(400).json({ error: 'userId/resId/amount không hợp lệ (amount 1..5)' });
      }
      res.json(await RatesService.rate(userId, resId, amount));
    } catch (e) { next(e); }
  },
  async listByRestaurant(req, res, next) {
    try {
      const resId = Number(req.params.resId);
      if (isNaN(resId)) return res.status(400).json({ error: 'resId không hợp lệ' });
      res.json(await RatesService.listByRestaurant(resId));
    } catch (e) { next(e); }
  },
  async listByUser(req, res, next) {
    try {
      const userId = Number(req.params.userId);
      if (isNaN(userId)) return res.status(400).json({ error: 'userId không hợp lệ' });
      res.json(await RatesService.listByUser(userId));
    } catch (e) { next(e); }
  }
};

export default RatesController;
