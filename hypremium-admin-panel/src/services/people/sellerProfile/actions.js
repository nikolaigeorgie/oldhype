export const GET_SELLER = 'GET_SELLER';
export const UPDATE_SELLER_STATE = 'UPDATE_SELLER_STATE';
export const GET_SELLER_SUCCESS = 'GET_SELLER_SUCCESS';

export const getSeller = (id) => ({
  type: GET_SELLER,
  id,
});

export const getSellerSuccess = (seller) => ({
  type: GET_SELLER_SUCCESS,
  seller,
});

export const updateSellerState = (id, eventType) => ({
  type: UPDATE_SELLER_STATE,
  id,
  eventType,
});
