export const GET_SELLERS = 'GET_SELLERS';
export const GET_SELLERS_SUCCESS = 'GET_SELLERS_SUCCESS';

export const getSellers = (limit, offset, q, sort, filter) => ({
  type: GET_SELLERS,
  limit,
  offset,
  q,
  sort,
  filter,
});

export const getSellersSuccess = (sellers) => ({
  type: GET_SELLERS_SUCCESS,
  sellers,
});
