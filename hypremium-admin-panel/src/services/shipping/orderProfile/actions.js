export const GET_ORDER_SUCCESS = 'GET_ORDER_SUCCESS';
export const GET_ORDER = 'GET_ORDER';
export const UPDATE_ORDER_STATE = 'UPDATE_ORDER_STATE';

export const getOrderSuccess = (order) => ({
  type: GET_ORDER_SUCCESS,
  order,
});

export const getOrder = (id) => ({
  type: GET_ORDER,
  id,
});

export const updateOrderState = (id, eventType) => ({
  type: UPDATE_ORDER_STATE,
  id,
  eventType,
});
