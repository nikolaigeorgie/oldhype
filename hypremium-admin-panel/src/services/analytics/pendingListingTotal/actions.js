export const GET_PENDING_LISTING_TOTAL = 'GET_PENDING_LISTING_TOTAL';
export const GET_PENDING_LISTING_TOTAL_SUCCESS = 'GET_PENDING_LISTING_TOTAL_SUCCESS';

export const getPendingListingTotal = () => ({
  type: GET_PENDING_LISTING_TOTAL,
});

export const getPendingListingTotalSuccess = (total) => ({
  type: GET_PENDING_LISTING_TOTAL_SUCCESS,
  total,
});