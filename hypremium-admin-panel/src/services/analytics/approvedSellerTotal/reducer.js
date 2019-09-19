import { GET_APPROVED_SELLER_TOTAL_SUCCESS } from './actions.js';

const approvedSellerTotal = (state = null, action) => {
  switch (action.type) {

  case GET_APPROVED_SELLER_TOTAL_SUCCESS:
    return action.total;

  default:
    return state;
  }
};

export default approvedSellerTotal;
