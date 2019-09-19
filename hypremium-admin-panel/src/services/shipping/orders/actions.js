export const GET_ORDERS_SUCCESS = 'GET_ORDERS_SUCCESS';
export const GET_ORDERS = 'GET_ORDERS';
export const GET_ORDERS_BY_USER = 'GET_ORDERS_BY_USER';


export const getOrdersSuccess = (orders) => ({
  type: GET_ORDERS_SUCCESS,
  orders,
});

export const getOrders = (limit, offset, q, sort, filter) => ({
  type: GET_ORDERS,
  limit,
  offset,
  q,
  sort,
  filter,
});

export const getOrdersByUser = (user) => ({
  type: GET_ORDERS_BY_USER,
  user,
});
