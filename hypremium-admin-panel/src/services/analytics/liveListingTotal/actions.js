export const GET_LIVE_LISTING_TOTAL = 'GET_LIVE_LISTING_TOTAL';
export const GET_LIVE_LISTING_TOTAL_SUCCESS = 'GET_LIVE_LISTING_TOTAL_SUCCESS';

export const getLiveListingTotal = () => ({
  type: GET_LIVE_LISTING_TOTAL,
});

export const getLiveListingTotalSuccess = (total) => ({
  type: GET_LIVE_LISTING_TOTAL_SUCCESS,
  total,
});