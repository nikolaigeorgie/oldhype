import { GET_SELLERS, GET_SELLERS_SUCCESS } from './actions.js';
import { GET_SELLER_SUCCESS } from '../sellerProfile/actions.js';

const sellers = (state = null, action) => {
  switch(action.type) {

  case GET_SELLERS_SUCCESS:
    return action.sellers;

  case GET_SELLER_SUCCESS:
    return state === null ? null : {
      ...state,
      results: state.results.map(seller => action.seller.id === seller.id ? action.seller : seller),
    };

  case GET_SELLERS:
    return null;

  default:
    return state;
  }
};

export default sellers;
