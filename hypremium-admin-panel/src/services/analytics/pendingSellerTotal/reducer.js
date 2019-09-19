import { GET_PENDING_SELLER_TOTAL_SUCCESS } from './actions.js';

const pendingSellerTotal = (state = null, action) => {
  switch (action.type) {

  case GET_PENDING_SELLER_TOTAL_SUCCESS:
    return action.total;

  default:
    return state;
  }
};

export default pendingSellerTotal;
