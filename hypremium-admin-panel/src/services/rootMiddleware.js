import inventoryMiddleware from './inventory/inventoryMiddleware.js';
import shippingMiddleware from './shipping/shippingMiddleware.js';
import peopleMiddleware from './people/peopleMiddleware.js';
import analyticsMiddleware from './analytics/analyticsMiddleware';

export default [
  ...inventoryMiddleware,
  ...shippingMiddleware,
  ...peopleMiddleware,
  ...analyticsMiddleware,
];
