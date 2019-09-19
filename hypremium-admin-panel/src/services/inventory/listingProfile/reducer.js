import {
  GET_LISTING_SUCCESS,
  GET_LISTING,
  DELETE_LISTING,
  RECEIVE_LISTING
} from './actions.js';

const listingProfile = (state = null, action) => {
  switch (action.type) {
    case GET_LISTING_SUCCESS:
    case RECEIVE_LISTING:
      return action.listing;

    case GET_LISTING:
    case DELETE_LISTING:
      return null;

    default:
      return state;
  }
};

export default listingProfile;
