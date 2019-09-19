import { GET_USER_TOTAL_SUCCESS } from './actions.js';

const userTotal = (state = null, action) => {
  switch (action.type) {

  case GET_USER_TOTAL_SUCCESS:
    return action.total;

  default:
    return state;
  }
};

export default userTotal;
