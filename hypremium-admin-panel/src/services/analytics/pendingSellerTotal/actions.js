export const GET_PENDING_SELLER_TOTAL = 'GET_PENDING_SELLER_TOTAL';
export const GET_PENDING_SELLER_TOTAL_SUCCESS = 'GET_PENDING_SELLER_TOTAL_SUCCESS';

export const getPendingSellerTotal = () => ({
  type: GET_PENDING_SELLER_TOTAL,
});

export const getPendingSellerTotalSuccess = (total) => ({
  type: GET_PENDING_SELLER_TOTAL_SUCCESS,
  total,
});