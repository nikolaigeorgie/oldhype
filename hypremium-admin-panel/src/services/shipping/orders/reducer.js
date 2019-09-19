import { GET_ORDERS_SUCCESS, GET_ORDERS, GET_ORDERS_BY_USER } from './actions.js';

const orders = (state = null, action) => {
  switch(action.type) {

  case GET_ORDERS_SUCCESS:
    return action.orders;

  case GET_ORDERS:
    return null;

  case GET_ORDERS_BY_USER:
    return null;

  default:
    return state;
  }
};

export default orders;
