import {
  GET_BRANDS_SUCCESS, GET_BRANDS,
  GET_BRAND_SUCCESS, GET_BRAND,
} from './actions.js';

const brands = (state = [], action) => {
  switch(action.type) {

  case GET_BRANDS_SUCCESS:
    return action.brands;

  case GET_BRAND_SUCCESS:
    return [action.brand];

  case GET_BRANDS:
    return [];

  case GET_BRAND:
    return [];

  default:
    return state;
  }
};

export default brands;
