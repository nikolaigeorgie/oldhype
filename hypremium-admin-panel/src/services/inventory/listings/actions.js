export const GET_LISTINGS_SUCCESS = 'GET_LISTINGS_SUCCESS';
export const GET_LISTINGS = 'GET_LISTINGS';
export const GET_LISTINGS_BY_SELLER = 'GET_LISTINGS_BY_SELLER';
export const EDIT_LISTING = 'EDIT_LISTING';
export const GET_LISTINGS_BY_PRODUCT_SUCCESS =
  'GET_LISTINGS_BY_PRODUCT_SUCCESS';

export const getListingsSuccess = listings => ({
  type: GET_LISTINGS_SUCCESS,
  listings
});

export const getListings = (limit, offset, q, sort, filter) => ({
  type: GET_LISTINGS,
  limit,
  offset,
  q,
  sort,
  filter
});

export const getListingsBySeller = id => ({
  type: GET_LISTINGS_BY_SELLER,
  id
});

export const getListingsByProductSuccess = product => ({
  type: GET_LISTINGS_BY_PRODUCT_SUCCESS,
  product
});
