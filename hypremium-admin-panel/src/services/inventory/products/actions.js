export const GET_PRODUCTS = 'GET_PRODUCTS';
export const GET_PRODUCTS_BY_BRAND = 'GET_PRODUCTS_BY_BRAND';
export const GET_PRODUCTS_BY_IDS = 'GET_PRODUCTS_BY_IDS';
export const GET_PRODUCTS_SUCCESS = 'GET_PRODUCTS_SUCCESS';

export const getProducts = (limit, offset, q, sort, filter) => ({
  type: GET_PRODUCTS,
  limit,
  offset,
  q,
  sort,
  filter,
});

export const getProductsByBrand = (limit, offset, id) => ({
  type: GET_PRODUCTS_BY_BRAND,
  limit,
  offset,
  id,
});

export const getProductsByIds = (ids) => ({
  type: GET_PRODUCTS_BY_IDS,
  ids,
});

export const getProductsSuccess = (products) => ({
  type: GET_PRODUCTS_SUCCESS,
  products,
});
