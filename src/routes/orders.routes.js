import { Router } from 'express';
import OrdersController from '../controllers/orders.controller.js';

const router = Router();
router.post('/', OrdersController.create);

export default router;
