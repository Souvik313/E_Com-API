import {Router} from 'express';
import { placeOrder, cancelOrder , getAllOrders } from '../controllers/order.controller.js';
import { authorize } from '../middleware/auth.middleware.js';
const orderRouter = Router();

orderRouter.post("/place" , authorize , placeOrder);

orderRouter.get("/orders" , authorize , getAllOrders);

orderRouter.delete("/delete" , cancelOrder);

export default orderRouter;