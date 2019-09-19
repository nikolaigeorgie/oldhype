import ordersMiddleware from './orders/middleware.js';
import orderProfileMiddleware from './orderProfile/middleware.js';
import inboundMiddleware from './inbound/middleware.js';
import outboundMiddleware from './outbound/middleware.js';

export default [
  ordersMiddleware,
  orderProfileMiddleware,
  inboundMiddleware,
  outboundMiddleware,
];
