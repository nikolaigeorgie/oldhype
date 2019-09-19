export const GET_USER = 'GET_USER';
export const GET_USER_SUCCESS = 'GET_USER_SUCCESS';

export const getUser = (id) => ({
  type: GET_USER,
  id,
});

export const getUserSuccess = (user) => ({
  type: GET_USER_SUCCESS,
  user,
});
