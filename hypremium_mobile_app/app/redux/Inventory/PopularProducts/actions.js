export const RECEIVE_POPULAR_PRODUCT = 'RECEIVE_POPULAR_PRODUCTS';

export const storePopularProducts = payload => ({
  type: RECEIVE_POPULAR_PRODUCT,
  payload,
});
