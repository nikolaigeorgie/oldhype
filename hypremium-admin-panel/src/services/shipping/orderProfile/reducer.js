import { GET_ORDER_SUCCESS, GET_ORDER } from './actions.js';

const orderProfile = (state = null, action) => {
  switch(action.type) {

  case GET_ORDER_SUCCESS:
    return action.order;

  case GET_ORDER:
    return null;

  default:
    return state;
  }
};

export default orderProfile;
