import { GET_SELLER, GET_SELLER_SUCCESS } from './actions.js';

const sellerProfile = (state = null, action) => {
  switch(action.type) {

  case GET_SELLER_SUCCESS:
    return action.seller;

  case GET_SELLER:
    return null;

  default:
    return state;
  }
};

export default sellerProfile;
