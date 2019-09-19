export const GET_TOP_VIEWED_PRODUCTS = 'GET_TOP_VIEWED_PRODUCTS';
export const GET_TOP_VIEWED_PRODUCTS_SUCCESS = 'GET_TOP_VIEWED_PRODUCTS_SUCCESS';

export const getTopViewedProducts = (client) => ({
  type: GET_TOP_VIEWED_PRODUCTS,
  client,
});

export const getTopViewedProductsSuccess = (data) => ({
  type: GET_TOP_VIEWED_PRODUCTS_SUCCESS,
  data,
});
