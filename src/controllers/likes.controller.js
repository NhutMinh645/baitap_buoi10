import LikesService from '../services/likes.service.js';

const LikesController = {
  async like(req, res, next) {
    try {
      const resId = Number(req.params.resId);
      const userId = Number(req.body.userId);
      if (!userId || isNaN(resId)) return res.status(400).json({ error: 'userId/resId không hợp lệ' });
      const data = await LikesService.like(userId, resId);
      res.json(data);
    } catch (e) { next(e); }
  },
  async unlike(req, res, next) {
    try {
      const resId = Number(req.params.resId);
      const userId = Number(req.body.userId);
      if (!userId || isNaN(resId)) return res.status(400).json({ error: 'userId/resId không hợp lệ' });
    const data = await LikesService.unlike(userId, resId);
      res.json(data);
    } catch (e) { next(e); }
  },
  async listByRestaurant(req, res, next) {
    try {
      const resId = Number(req.params.resId);
      if (isNaN(resId)) return res.status(400).json({ error: 'resId không hợp lệ' });
      res.json(await LikesService.listByRestaurant(resId));
    } catch (e) { next(e); }
  },
  async listByUser(req, res, next) {
    try {
      const userId = Number(req.params.userId);
      if (isNaN(userId)) return res.status(400).json({ error: 'userId không hợp lệ' });
      res.json(await LikesService.listByUser(userId));
    } catch (e) { next(e); }
  }
};

export default LikesController;
