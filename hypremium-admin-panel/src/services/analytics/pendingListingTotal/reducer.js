import { GET_PENDING_LISTING_TOTAL_SUCCESS } from './actions.js';

const pendingListingTotal = (state = null, action) => {
  switch (action.type) {

  case GET_PENDING_LISTING_TOTAL_SUCCESS:
    return action.total;

  default:
    return state;
  }
};

export default pendingListingTotal;
