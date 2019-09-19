import { combineReducers } from 'redux';
import orders from './orders/reducer.js';
import inbound from './inbound/reducer.js';
import outbound from './outbound/reducer.js';
import orderProfile from './orderProfile/reducer.js';

export const apiName = 'shipping-service';

const shipping = combineReducers({
  orders,
  orderProfile,
  inbound,
  outbound,
});

export default shipping;
