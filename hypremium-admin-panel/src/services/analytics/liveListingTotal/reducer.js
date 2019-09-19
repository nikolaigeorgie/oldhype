import { GET_LIVE_LISTING_TOTAL_SUCCESS } from './actions.js';

const liveListingTotal = (state = null, action) => {
  switch (action.type) {

  case GET_LIVE_LISTING_TOTAL_SUCCESS:
    return action.total;

  default:
    return state;
  }
};

export default liveListingTotal;
