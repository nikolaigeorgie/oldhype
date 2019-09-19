export const GET_APPROVED_SELLER_TOTAL = 'GET_APPROVED_SELLER_TOTAL';
export const GET_APPROVED_SELLER_TOTAL_SUCCESS = 'GET_APPROVED_SELLER_TOTAL_SUCCESS';

export const getApprovedSellerTotal = () => ({
  type: GET_APPROVED_SELLER_TOTAL,
});

export const getApprovedSellerTotalSuccess = (total) => ({
  type: GET_APPROVED_SELLER_TOTAL_SUCCESS,
  total,
});