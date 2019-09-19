export const GET_USER_TOTAL = 'GET_TOTAL_USER';
export const GET_USER_TOTAL_SUCCESS = 'GET_TOTAL_USER_SUCCESS';

export const getUserTotal = () => ({
  type: GET_USER_TOTAL,
});

export const getUserTotalSuccess = (total) => ({
  type: GET_USER_TOTAL_SUCCESS,
  total,
});