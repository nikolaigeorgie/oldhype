import { GET_TOP_VIEWED_PRODUCTS_SUCCESS } from './actions.js';

const topViewedProducts = (state = null, action) => {
  switch(action.type) {

  case GET_TOP_VIEWED_PRODUCTS_SUCCESS:
    return action.data;

  default:
    return state;
  }
};

export default topViewedProducts;
