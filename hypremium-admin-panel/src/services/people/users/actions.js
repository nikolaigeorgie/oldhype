export const GET_USERS = 'GET_USERS';
export const GET_USERS_SUCCESS = 'GET_USERS_SUCCESS';

export const getUsers = (limit, offset, q, sort) => ({
  type: GET_USERS,
  limit,
  offset,
  q,
  sort,
});

export const getUsersSuccess = (users) => ({
  type: GET_USERS_SUCCESS,
  users,
});
