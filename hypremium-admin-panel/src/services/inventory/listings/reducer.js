import {
  GET_LISTINGS_SUCCESS, GET_LISTINGS,
  GET_LISTINGS_BY_PRODUCT_SUCCESS,
} from './actions.js';

import { GET_LISTING_SUCCESS } from '../listingProfile/actions.js';

const listings = (state = null, action) => {
  switch(action.type) {

  case GET_LISTINGS_SUCCESS:
    return action.listings;

  case GET_LISTINGS_BY_PRODUCT_SUCCESS:
    return { results: action.product.listings.map(listing => ({
      ...listing,
      product: action.product,
    }))};

  case GET_LISTINGS:
    return null;

  case GET_LISTING_SUCCESS:
    return state === null ? null : {
      ...state,
      results: state.results.map(listing => action.listing.id === listing.id ? action.listing : listing),
    };

  default:
    return state;
  }
};

export default listings;
