import { Router } from 'express';
import LikesController from '../controllers/likes.controller.js';
import RatesController from '../controllers/rates.controller.js';

const router = Router();

// Likes
router.post('/:resId/like', LikesController.like);
router.delete('/:resId/like', LikesController.unlike);
router.get('/:resId/likes', LikesController.listByRestaurant);
router.get('/users/:userId/likes', LikesController.listByUser);

// Ratings
router.post('/:resId/rate', RatesController.rate);
router.get('/:resId/ratings', RatesController.listByRestaurant);
router.get('/users/:userId/ratings', RatesController.listByUser);

export default router;
