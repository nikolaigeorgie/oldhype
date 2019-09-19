import { GET_USERS_SUCCESS, GET_USERS } from './actions.js';

const users = (state = null, action) => {
  switch(action.type) {

  case GET_USERS_SUCCESS:
    return action.users;

  case GET_USERS:
    return null;

  default:
    return state;
  }
};

export default users;
