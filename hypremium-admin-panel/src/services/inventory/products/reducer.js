import { GET_PRODUCTS_SUCCESS, GET_PRODUCTS } from './actions.js';

const products = (state = null, action) => {
  switch(action.type) {

  case GET_PRODUCTS_SUCCESS:
    return action.products;

  case GET_PRODUCTS:
    return null;

  default:
    return state;
  }
};

export default products;
