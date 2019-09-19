import { GET_USER_SUCCESS, GET_USER } from './actions.js';

const userProfile = (state = null, action) => {
  switch(action.type) {

  case GET_USER_SUCCESS:
    return action.user;

  case GET_USER:
    return null;

  default:
    return state;
  }
};

export default userProfile;
