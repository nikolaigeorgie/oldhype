import { ShippingService } from 'hypremium-sdk';

import { createAction } from '../../../lib/ReduxUtils';
import {
  createRefreshAction,
  paginatorBuilder,
} from '../../../lib/ReduxUtils/api-utils';

/* Actions */
export const RECEIVED_ORDERS = 'HP.SHIPPING.ORDERS.RECEIVED_DATA';
export const RESET_ORDERS = 'HP.SHIPPING.ORDERS.RESET_DATA';

/* Action Creators */
export const resetOrders = createAction(RESET_ORDERS);
export const receivedOrders = createAction(RECEIVED_ORDERS);

/* Thunks */
export const createOrder = body => async dispatch => {
  const order = await dispatch(ShippingService.orders.post(body));
  return order;
};

export const getOrderByListing = id => async dispatch => {
  const order = await dispatch(ShippingService.orders.getByListing({ id }));
  return order;
};

// PAGINATED ORDERS

export const indexOrders = (id, states) => async dispatch => {
  const order = await dispatch(
    ShippingService.orders.filterByUser({ id, states }),
  );
  return order.results;
};

export const indexOrdersRaw = params => async dispatch => {
  const order = await dispatch(ShippingService.orders.filterByUser(params));
  return order;
};

export const indexOrdersByUser = (id, params) => async dispatch => {
  const order = await dispatch(ShippingService.orders.filter(id, params));
  return order;
};

export const refreshOrdersTask = {
  reset: resetOrders,
  request: indexOrders,
  receive: receivedOrders,
};

export const refreshOrders = createRefreshAction(refreshOrdersTask);

export const createOrdersPaginator = paginatorBuilder({
  ...refreshOrdersTask,
  request: indexOrdersRaw,
});
